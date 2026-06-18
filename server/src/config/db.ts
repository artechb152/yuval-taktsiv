import mongoose from 'mongoose';
import dns from 'dns';

/**
 * `mongodb+srv://` URIs require a DNS SRV lookup. Node's resolver (c-ares)
 * talks to the system nameservers directly, and some setups (VPNs, Docker,
 * local DNS proxies) leave Node pointed at a loopback resolver that refuses
 * SRV queries — surfacing as `querySrv ECONNREFUSED`. When the only configured
 * resolver is loopback, fall back to public DNS for this process so SRV lookups
 * succeed. (Does not change system DNS, only this Node process.)
 */
function ensureSrvResolvable(): void {
  const servers = dns.getServers();
  const isLoopback = (s: string) => s.startsWith('127.') || s.startsWith('::1') || s === '0.0.0.0';
  if (servers.length === 0 || servers.every(isLoopback)) {
    const nonLoopback = servers.filter((s) => !isLoopback(s));
    dns.setServers(['8.8.8.8', '1.1.1.1', ...nonLoopback]);
    console.log('ℹ Local DNS resolver is loopback-only; using public DNS for the Atlas SRV lookup.');
  }
}

/**
 * Connects to MongoDB Atlas using the MONGO_URI from the environment.
 * Exits the process with a clear message if the URI is missing or the
 * connection fails — the game's content lives in Mongo, so there is no
 * point serving routes without a database.
 */
export const connectDB = async (): Promise<void> => {
  const uri = process.env.MONGO_URI;

  if (!uri || uri.trim() === '') {
    console.error(
      '\n❌ MONGO_URI is empty.\n' +
        '   Open server/.env and paste your MongoDB Atlas connection string,\n' +
        '   then restart the server. (See server/.env.example for the format.)\n'
    );
    process.exit(1);
  }

  if (uri.startsWith('mongodb+srv://')) {
    ensureSrvResolvable();
  }

  try {
    const conn = await mongoose.connect(uri);
    console.log(`✅ MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`❌ Database connection error: ${error}`);
    process.exit(1);
  }
};
