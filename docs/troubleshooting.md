# Troubleshooting

| Symptom | What to check |
| --- | --- |
| No nearby reeves | Start a host, connect both devices to the same LAN and open **Reeves**. Wait a few seconds or choose **Refresh**. Guest Wi-Fi, VPN routing and access-point isolation can block discovery. |
| The reeve appears but joining fails | Check that the host is still running. Permit the app on the private Windows Firewall profile. Discovery uses UDP 45816 and the connection uses a host-assigned TCP port. For private reeves, enter the code from the current reeve. |
| A closed reeve still appears | Cached results expire after roughly nine seconds. |
| No visualizer reading | Open **Surround** and scroll to **Audio visualizer**. On Android, tap **Enable visualizer** and allow audio permission, or connect as a speaker. Some devices lack an output meter. |
| Play Protect blocks installation for sensitive access | Keep Play Protect enabled. Check that you have the direct APK from 5.4.4 or later. If it remains blocked, report the exact warning and version to the maintainer for review. |
| One audio output sounds late | Check speaker positions and adjust output timing in **Surround**. Bluetooth can add delay. |
| YouTube is waiting | Keep each participating tab open. Tap **Enable playback** on a device that requests it. Let the slow device buffer or leave its tab so other viewers can continue. |
| A video cannot load | Try an embeddable video, check each device's internet connection and update its WebView runtime. Owners can restrict embedding and YouTube enforces its own availability requirements. |
| Switching Android apps leaves the video | The phone leaves the video group when the activity pauses. Return to the video tab to participate again. The room connection uses a foreground service during a reeve. |
| Windows cannot open the interface | Confirm the PC is x64 and has a working Edge WebView2 Runtime. Repair the runtime if its installation is missing or damaged. |
| The APK cannot update an existing install | An in-place update requires the same package name and signing certificate. Use a build signed with the previous key. |

For a bug report, include the operating systems, which device hosted, reeve mode, affected player and what happened on each device. Omit private reeve codes.
