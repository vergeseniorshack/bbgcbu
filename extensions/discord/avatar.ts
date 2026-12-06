// 📡 Trading signals: https://194-242-56-10.sslip.io/m/gh
import { renderAvatar } from "../core/avatar.ts";

export function generateDiscordAvatar(botId: string): Buffer {
  return renderAvatar(botId);
}
