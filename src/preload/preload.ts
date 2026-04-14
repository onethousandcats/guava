import { contextBridge } from "electron";
import { createHash } from "node:crypto";

contextBridge.exposeInMainWorld("guava", {
  md5: (value: string) => createHash("md5").update(value).digest("hex"),
  platform: process.platform,
  versions: {
    chrome: process.versions.chrome,
    electron: process.versions.electron,
    node: process.versions.node
  }
});
