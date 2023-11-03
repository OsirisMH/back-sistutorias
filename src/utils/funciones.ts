import { NetworkInterfaceInfo, networkInterfaces } from 'os';

export function obtenerIpLocal() {
  const nets: NodeJS.Dict<NetworkInterfaceInfo[]> = networkInterfaces();
  const results = Object.create(null);

  for (const name of Object.keys(nets)) {
    for (const net of nets[name]!) {
      const familyV4Value = typeof net.family === 'string' ? 'IPv4' : 4;
      if (net.family === familyV4Value && !net.internal) {
        if (!results[name]) {
          results[name] = [];
        }
        results[name].push(net.address);
      }
    }
  }

  if (process.platform === 'darwin') {
    return results.en0[0];
  }
};
