# THE ROOMS 下载站（本地测试）

## 当前地址
- 本机：http://127.0.0.1:8090/
- 同 Wi-Fi 其他设备：把 127.0.0.1 换成手机/电脑的局域网 IP（若系统允许）
- 端口：8090
- 根目录：/root/workspace/TheRoomsSite

## 启动
```bash
cd /root/workspace/TheRoomsSite
python3 -m http.server 8090 --bind 0.0.0.0
```

## 内容
- index.html / assets/site.css / assets/site.js
- downloads/TheRooms_v3.9.apk（3.4 MB，versionCode 32）
- 图标、安装说明、版本记录、素材署名

## 已测试
- 首页 200
- APK 200，Content-Type: application/vnd.android.package-archive
- 桌面 1440×1000、手机 390×844 截图无横向溢出
- 下载按钮可触发 APK 下载，无 404 / 页面 JS 错误

## 上公网前
1. 确认 APK 可以安装并启动。
2. 再决定托管：Cloudflare Pages / Netlify / VPS + Nginx。
3. APK 放同一目录，保持 `downloads/TheRooms_v3.9.apk` 路径。
