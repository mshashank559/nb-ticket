import mongoose from 'mongoose';
import dotenv from 'dotenv';
import dns from 'dns';

// Fix Node SRV resolution on Windows only.
// On Linux (EC2) forcing external DNS servers causes intermittent
// "buffering timed out" flakes -- rely on the VPC resolver there.
if (process.platform === 'win32') {
  dns.setServers(['8.8.8.8', '8.8.4.4']);
}

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb+srv://tech_db_user:7hTZpQHduYzRXW0y@cluster0.womfuws.mongodb.net/tes_desk?retryWrites=true&w=majority';

const RECONNECT_DELAY_MS = 10000;
const HEALTH_PING_INTERVAL_MS = 60000;

let reconnectTimer = null;
let connectInProgress = false;

async function tryConnect() {
  const state = mongoose.connection.readyState;
  // 0=disconnected, 1=connected, 2=connecting, 3=disconnecting
  if (state === 1 || state === 2 || state === 3 || connectInProgress) return;
  connectInProgress = true;
  try {
    const conn = await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });
    console.log(`[MongoDB Connected] Host: ${conn.connection.host}, Database: ${conn.connection.name}`);
  } catch (error) {
    console.error(`[MongoDB Connection Error]: ${error.message}`);
    scheduleReconnect();
  } finally {
    connectInProgress = false;
  }
}

function scheduleReconnect() {
  if (reconnectTimer) return;
  reconnectTimer = setTimeout(() => {
    reconnectTimer = null;
    tryConnect();
  }, RECONNECT_DELAY_MS);
  if (reconnectTimer.unref) reconnectTimer.unref();
}

mongoose.connection.on('disconnected', () => {
  console.warn('[MongoDB] Disconnected - reconnecting automatically');
  scheduleReconnect();
});

mongoose.connection.on('reconnected', () => {
  console.log('[MongoDB] Reconnected');
});

// Safety net: if the driver thinks it is connected but the socket is silently
// dead (queries buffer then time out), ping and force a fresh connection.
const healthTimer = setInterval(async () => {
  if (mongoose.connection.readyState !== 1) {
    tryConnect();
    return;
  }
  try {
    await mongoose.connection.db.admin().ping();
  } catch (error) {
    console.error('[MongoDB] Health ping failed:', error.message);
    try {
      await mongoose.disconnect();
    } catch (e) {}
    scheduleReconnect();
  }
}, HEALTH_PING_INTERVAL_MS);
if (healthTimer.unref) healthTimer.unref();

export const connectDB = async () => {
  await tryConnect();
  return mongoose.connection;
};
