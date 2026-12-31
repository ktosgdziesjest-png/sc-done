package pl.supercapibara.game;

import android.Manifest;
import android.annotation.SuppressLint;
import android.bluetooth.BluetoothAdapter;
import android.bluetooth.BluetoothDevice;
import android.bluetooth.BluetoothManager;
import android.bluetooth.BluetoothServerSocket;
import android.bluetooth.BluetoothSocket;
import android.content.Context;
import android.content.Intent;
import android.content.pm.PackageManager;
import android.os.Build;
import android.provider.Settings;

import androidx.core.content.ContextCompat;

import com.getcapacitor.JSArray;
import com.getcapacitor.JSObject;
import com.getcapacitor.PermissionState;
import com.getcapacitor.Plugin;
import com.getcapacitor.PluginCall;
import com.getcapacitor.PluginMethod;
import com.getcapacitor.annotation.CapacitorPlugin;
import com.getcapacitor.annotation.Permission;
import com.getcapacitor.annotation.PermissionCallback;

import java.io.IOException;
import java.io.InputStream;
import java.io.OutputStream;
import java.nio.charset.StandardCharsets;
import java.util.Set;
import java.util.UUID;
import java.util.concurrent.ExecutorService;
import java.util.concurrent.Executors;
import java.util.concurrent.atomic.AtomicInteger;

@CapacitorPlugin(
        name = "CapibaraBluetooth",
        permissions = {
                @Permission(
                        alias = "bluetooth",
                        strings = {
                                Manifest.permission.BLUETOOTH_CONNECT,
                                Manifest.permission.BLUETOOTH_SCAN
                        }
                )
        }
)
public class CapibaraBluetoothPlugin extends Plugin {
    private static final String SERVICE_NAME = "SuperCapibaraCoop";
    private static final UUID SERVICE_UUID =
            UUID.fromString("7c1e9b20-4f3a-4d1c-9e6b-2a5f8c3d1e42");

    private final ExecutorService ioExecutor = Executors.newSingleThreadExecutor();
    private final Object socketLock = new Object();

    private BluetoothServerSocket serverSocket;
    private BluetoothSocket activeSocket;
    private OutputStream outputStream;
    private Thread acceptThread;
    private Thread readThread;
    private volatile boolean running = false;
    private final AtomicInteger connGen = new AtomicInteger(0);
    private final AtomicInteger queuedWrites = new AtomicInteger(0);

    private BluetoothAdapter getAdapter() {
        BluetoothManager manager =
                (BluetoothManager) getContext().getSystemService(Context.BLUETOOTH_SERVICE);
        if (manager != null && manager.getAdapter() != null) {
            return manager.getAdapter();
        }
        return BluetoothAdapter.getDefaultAdapter();
    }

    private boolean hasBluetoothPermissions() {
        if (Build.VERSION.SDK_INT >= Build.VERSION_CODES.S) {
            return ContextCompat.checkSelfPermission(
                    getContext(), Manifest.permission.BLUETOOTH_CONNECT
            ) == PackageManager.PERMISSION_GRANTED;
        }
        return true;
    }

    @PluginMethod
    public void isAvailable(PluginCall call) {
        BluetoothAdapter adapter = getAdapter();
        JSObject ret = new JSObject();
        ret.put("supported", adapter != null);
        ret.put("enabled", adapter != null && adapter.isEnabled());
        ret.put("permissionGranted", hasBluetoothPermissions());
        call.resolve(ret);
    }

    @PluginMethod
    public void requestBluetoothPermissions(PluginCall call) {
        if (Build.VERSION.SDK_INT < Build.VERSION_CODES.S || hasBluetoothPermissions()) {
            JSObject ret = new JSObject();
            ret.put("granted", true);
            call.resolve(ret);
            return;
        }
        requestPermissionForAlias("bluetooth", call, "bluetoothPermissionCallback");
    }

    @PermissionCallback
    private void bluetoothPermissionCallback(PluginCall call) {
        JSObject ret = new JSObject();
        ret.put("granted", getPermissionState("bluetooth") == PermissionState.GRANTED || hasBluetoothPermissions());
        call.resolve(ret);
    }

    @PluginMethod
    public void openBluetoothSettings(PluginCall call) {
        try {
            Intent intent = new Intent(Settings.ACTION_BLUETOOTH_SETTINGS);
            intent.addFlags(Intent.FLAG_ACTIVITY_NEW_TASK);
            getContext().startActivity(intent);
        } catch (Exception ignored) {
        }
        call.resolve();
    }

    @SuppressLint("MissingPermission")
    @PluginMethod
    public void getPairedDevices(PluginCall call) {
        BluetoothAdapter adapter = getAdapter();
        JSArray devices = new JSArray();
        if (adapter == null || !hasBluetoothPermissions()) {
            JSObject ret = new JSObject();
            ret.put("devices", devices);
            call.resolve(ret);
            return;
        }
        try {
            Set<BluetoothDevice> bonded = adapter.getBondedDevices();
            if (bonded != null) {
                for (BluetoothDevice d : bonded) {
                    JSObject item = new JSObject();
                    String name = d.getName();
                    item.put("name", name != null && !name.isEmpty() ? name : d.getAddress());
                    item.put("address", d.getAddress());
                    devices.put(item);
                }
            }
        } catch (SecurityException ignored) {
        }
        JSObject ret = new JSObject();
        ret.put("devices", devices);
        call.resolve(ret);
    }

    @SuppressLint("MissingPermission")
    @PluginMethod
    public void startHost(PluginCall call) {
        BluetoothAdapter adapter = getAdapter();
        if (adapter == null) {
            call.reject("bt_unsupported");
            return;
        }
        if (!hasBluetoothPermissions()) {
            call.reject("permission_denied");
            return;
        }
        if (!adapter.isEnabled()) {
            call.reject("bt_disabled");
            return;
        }

        closeSockets();
        final int myGen = connGen.incrementAndGet();
        running = true;

        try {
            BluetoothServerSocket server =
                    adapter.listenUsingRfcommWithServiceRecord(SERVICE_NAME, SERVICE_UUID);
            synchronized (socketLock) {
                serverSocket = server;
            }
            acceptThread = new Thread(() -> {
                try {
                    BluetoothSocket accepted = server.accept();
                    if (accepted == null) return;
                    if (connGen.get() != myGen) {
                        closeQuietly(accepted);
                        return;
                    }
                    synchronized (socketLock) {
                        closeQuietly(serverSocket);
                        serverSocket = null;
                        activeSocket = accepted;
                        outputStream = accepted.getOutputStream();
                    }
                    String remoteName = accepted.getRemoteDevice() != null
                            ? accepted.getRemoteDevice().getName()
                            : "";
                    String remoteAddr = accepted.getRemoteDevice() != null
                            ? accepted.getRemoteDevice().getAddress()
                            : "";
                    JSObject info = new JSObject();
                    info.put("name", remoteName != null && !remoteName.isEmpty() ? remoteName : remoteAddr);
                    info.put("address", remoteAddr);
                    info.put("role", "host");
                    notifyListeners("connected", info);
                    startReaderLoop(accepted, myGen);
                } catch (IOException e) {
                    if (running && connGen.get() == myGen) {
                        JSObject err = new JSObject();
                        err.put("message", e.getMessage() != null ? e.getMessage() : "host_accept_failed");
                        notifyListeners("error", err);
                    }
                } catch (SecurityException e) {
                    if (running && connGen.get() == myGen) {
                        JSObject err = new JSObject();
                        err.put("message", "permission_denied");
                        notifyListeners("error", err);
                    }
                }
            }, "CapibaraBtAccept");
            acceptThread.start();

            JSObject ret = new JSObject();
            ret.put("started", true);
            call.resolve(ret);
        } catch (IOException e) {
            running = false;
            call.reject("host_failed");
        } catch (SecurityException e) {
            running = false;
            call.reject("permission_denied");
        }
    }

    @SuppressLint("MissingPermission")
    @PluginMethod
    public void connect(PluginCall call) {
        String address = call.getString("address");
        if (address == null || address.isEmpty()) {
            call.reject("invalid_address");
            return;
        }
        BluetoothAdapter adapter = getAdapter();
        if (adapter == null) {
            call.reject("bt_unsupported");
            return;
        }
        if (!hasBluetoothPermissions()) {
            call.reject("permission_denied");
            return;
        }
        if (!adapter.isEnabled()) {
            call.reject("bt_disabled");
            return;
        }

        closeSockets();
        final int myGen = connGen.incrementAndGet();
        running = true;

        new Thread(() -> {
            try {
                try {
                    adapter.cancelDiscovery();
                } catch (SecurityException ignored) {
                }
                BluetoothDevice device = adapter.getRemoteDevice(address);
                BluetoothSocket socket = device.createRfcommSocketToServiceRecord(SERVICE_UUID);
                socket.connect();
                if (connGen.get() != myGen) {
                    closeQuietly(socket);
                    return;
                }
                synchronized (socketLock) {
                    activeSocket = socket;
                    outputStream = socket.getOutputStream();
                }
                String remoteName = device.getName();
                String finalName = remoteName != null && !remoteName.isEmpty() ? remoteName : address;

                JSObject ret = new JSObject();
                ret.put("connected", true);
                ret.put("name", finalName);
                call.resolve(ret);

                JSObject info = new JSObject();
                info.put("name", finalName);
                info.put("address", address);
                info.put("role", "guest");
                notifyListeners("connected", info);

                startReaderLoop(socket, myGen);
            } catch (IOException e) {
                if (connGen.get() == myGen) {
                    running = false;
                    closeSockets();
                }
                call.reject("connect_failed");
            } catch (IllegalArgumentException | SecurityException e) {
                if (connGen.get() == myGen) {
                    running = false;
                    closeSockets();
                }
                call.reject("connect_failed");
            }
        }, "CapibaraBtConnect").start();
    }

    private void startReaderLoop(BluetoothSocket socket, int myGen) {
        readThread = new Thread(() -> {
            byte[] buf = new byte[4096];
            try {
                InputStream in = socket.getInputStream();
                while (running && connGen.get() == myGen) {
                    int n = in.read(buf);
                    if (n == -1) break;
                    if (n > 0) {
                        String chunk = new String(buf, 0, n, StandardCharsets.UTF_8);
                        JSObject msg = new JSObject();
                        msg.put("data", chunk);
                        notifyListeners("message", msg);
                    }
                }
            } catch (IOException ignored) {
            } finally {
                if (connGen.get() == myGen && running) {
                    closeSockets();
                    JSObject disc = new JSObject();
                    disc.put("reason", "peer_disconnected");
                    notifyListeners("disconnected", disc);
                }
            }
        }, "CapibaraBtRead");
        readThread.start();
    }

    @PluginMethod
    public void send(PluginCall call) {
        String data = call.getString("data");
        if (data == null || data.isEmpty()) {
            call.resolve();
            return;
        }
        // Drop stale world-state snapshots if RFCOMM output is temporarily backed up
        boolean isState = data.startsWith("{\"t\":\"state\"");
        if (isState && queuedWrites.get() >= 2) {
            call.resolve();
            return;
        }
        byte[] bytes = data.getBytes(StandardCharsets.UTF_8);
        queuedWrites.incrementAndGet();
        ioExecutor.execute(() -> {
            try {
                OutputStream out;
                synchronized (socketLock) {
                    out = outputStream;
                }
                if (out == null) return;
                out.write(bytes);
                out.flush();
            } catch (IOException e) {
                boolean wasRunning = running;
                closeSockets();
                if (wasRunning) {
                    JSObject disc = new JSObject();
                    disc.put("reason", "write_failed");
                    notifyListeners("disconnected", disc);
                }
            } finally {
                queuedWrites.updateAndGet(v -> Math.max(0, v - 1));
            }
        });
        call.resolve();
    }

    @PluginMethod
    public void disconnect(PluginCall call) {
        closeSockets();
        call.resolve();
    }

    private void closeSockets() {
        connGen.incrementAndGet();
        running = false;
        queuedWrites.set(0);
        synchronized (socketLock) {
            closeQuietly(outputStream);
            outputStream = null;
            closeQuietly(activeSocket);
            activeSocket = null;
            closeQuietly(serverSocket);
            serverSocket = null;
        }
    }

    private static void closeQuietly(java.io.Closeable closeable) {
        if (closeable == null) return;
        try {
            closeable.close();
        } catch (IOException ignored) {
        }
    }

    @Override
    protected void handleOnDestroy() {
        closeSockets();
        ioExecutor.shutdownNow();
        super.handleOnDestroy();
    }
}
