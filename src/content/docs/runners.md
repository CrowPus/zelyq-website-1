---
title: Runners
description: Add your own machines. One that connects out to Zelyq, or one reached over SSH, on Linux, macOS or Windows.
---

A runner is a machine that does a pipeline's work and hosts your deployed apps. `local` is the Zelyq server itself. Everything else is a machine you add under **Pipelines → Runners**. Only team admins can.

| | The machine connects to Zelyq | Zelyq connects over SSH |
| --- | --- | --- |
| Open on the machine | Nothing | Its SSH port, to the Zelyq server |
| Behind a firewall or NAT | Works | Needs a port opened |
| Set up with | One install command | One set-up command, then its address |
| Needs | Outgoing HTTPS. Linux with systemd, macOS or Windows | An SSH server |

Start with the first. Choose SSH when the machine already has it and you would rather install nothing.

## A machine that connects to Zelyq

The machine opens one connection to Zelyq, over HTTPS, and keeps it. Zelyq sends each step down
that connection. **Nothing on the machine is open to the internet**: no public address, no SSH
port, no firewall rule. This is how GitHub Actions and GitLab runners work, and it is the way for
production servers and for machines behind a firewall or NAT. Linux (with systemd), macOS and
Windows.

Open **Pipelines → Runners → Add runner → The machine connects to Zelyq**. You need to be a team
admin.

1. **Name it** the way pipelines will call it (`runs-on: prod-01`), with labels if you want them.
2. **Choose the machine's system and paste the install command** Zelyq shows, once, on the
   machine: on Linux and macOS as a user who can use `sudo`, on Windows in PowerShell opened with
   **Run as administrator**. It:

   - creates the runner's user (`zelyq` unless you choose another name) and adds it to the
     `docker` group (`docker-users` on Windows) when Docker is installed; only if you tick it, lets
     it use `sudo` (on Windows: makes it an administrator). On macOS the user is hidden from the
     login window; on Windows it gets a long random password nobody sees;
   - installs a Node of its own in `/opt/zelyq-runner` (Windows: `C:\Program Files\Zelyq Runner`),
     from nodejs.org, checked against nodejs.org's published checksums;
   - downloads the runner program from your Zelyq and checks it against the checksum in the command;
   - makes the machine's own key and registers its public half with Zelyq, using the **one-time
     code** in the command. The code works once, for an hour, and is shown only then. The private
     key never leaves the machine;
   - starts the runner as that user and keeps it running, also after every restart: the systemd
     service `zelyq-runner` on Linux, the launchd service `dev.zelyq.runner` on macOS, the scheduled
     task **Zelyq runner** on Windows. On macOS the service gets a login session of its own
     (`SessionCreate`). Without one, macOS ignores the user's keychains, and an iOS build cannot
     sign. A Mac runner installed before this needs installing again. Or add the setting by hand,
     then restart the runner:

     ```sh
     sudo /usr/libexec/PlistBuddy -c "Add :SessionCreate bool true" /Library/LaunchDaemons/dev.zelyq.runner.plist
     sudo launchctl bootout system/dev.zelyq.runner
     sudo launchctl bootstrap system /Library/LaunchDaemons/dev.zelyq.runner.plist
     ```

3. Within seconds the runner shows **Online**. **Test connection** shows what the machine has.

The machine needs to reach your Zelyq's address over HTTPS (port 443, outgoing), nothing else.
If something in front of Zelyq lets only some visitors in (an IP allowlist, a login page), let these
three through to Zelyq for everyone: `/runner-agent/` (the program), `/api/runner-agent/` (the
one-time code) and `/ws/runner-agent` (the connection). Each one protects itself: the program is
checked against its checksum, the code works once, and the connection must prove the runner's key.
Zelyq's address is `ZELYQ_PUBLIC_URL` when it is set, otherwise the address you opened Zelyq at.

**How it stays safe.** Each time it connects, the runner signs a fresh random value from Zelyq with
its key; any other key is refused. It runs only what comes from your Zelyq, over verified HTTPS.
Secrets reach it only for the runs on it, the same way as an SSH runner. **Remove** on the runner
ends its connection at once, and it cannot come back. **Install again** makes a new code: the
machine that installs with it takes the runner over, and the one before is cut off.

**When the connection drops** (a restart, a network blip) the runner connects again by itself,
waiting a little longer each time. A step that was running fails, as with a lost SSH connection; a
run that starts while the runner is reconnecting waits up to 30 seconds for it. On the machine:

| System | Is it running? | What it is doing |
|---|---|---|
| Linux | `systemctl status zelyq-runner` | `journalctl -u zelyq-runner` |
| macOS | `sudo launchctl print system/dev.zelyq.runner` | `.zelyq-runner/runner.log` in the runner user's folder |
| Windows | `Get-ScheduledTask -TaskName 'Zelyq runner' \| Get-ScheduledTaskInfo` | `.zelyq-runner\runner.log` in the runner user's folder |

On Windows the runner starts each command in `cmd.exe`, as Windows' own SSH server does, so a
pipeline behaves the same on a Windows runner whichever way it connects.

## A machine reached over SSH

Any machine with an SSH server can be a runner: a cloud VM, a Mac mini, a Windows build box. Open
**Pipelines → Runners**. You need to be a team admin.

1. **Set the machine up.** The page gives one command for Linux, macOS or Windows. Paste it once
   on the machine, as a user who can use `sudo` (on Windows: PowerShell, Run as administrator). It:

   - creates the runner's user (`zelyq` unless you choose another name), or reuses it;
   - lets the team's key in, with the permissions SSH insists on;
   - adds the user to the `docker` group when Docker is installed;
   - on Windows, installs and starts the OpenSSH Server and creates the user's folder;
   - only if you tick it, gives the user admin rights (`sudo` without a password, or Windows
     Administrators). Then every pipeline that runs there can do anything on the machine.

   Running it again is safe. Many cloud images (Google Cloud, AWS, Azure) refuse SSH as `root` even
   with the right key, which is why the runner gets a user of its own.

   Already have a user? **Copy key only** and add it to that user's `~/.ssh/authorized_keys`.

2. **Add the runner:** a name (`build-01`), the host or IP, the port, the SSH user (`zelyq`), and
   labels if you want them (`docker`, `gpu`). **Edit** changes any of these later.
3. **Test connection.** Zelyq connects and shows the machine's fingerprint, for example
   `SHA256:3e1f…`. Check it on the machine itself:

   ```sh
   for f in /etc/ssh/ssh_host_*_key.pub; do ssh-keygen -lf "$f"; done
   ```

   If one line matches, press **It matches — confirm**. From then on Zelyq talks only to that machine.
   If a machine ever shows a different fingerprint, every run on it stops with "identity changed"
   until an admin confirms the new one. That is what should happen after you reinstall the machine,
   and never otherwise.

Each run gets its own folder on the machine: `~/zelyq/runs/<id>` (on Windows,
`%USERPROFILE%\zelyq\r\<id>`). The folder is removed after a run that passes. It is kept after a run
that fails, so you can sign in and look.

### Firewalls and ports

| From → to | Port | Needed for |
| --- | --- | --- |
| Zelyq server → SSH runner | the runner's SSH port (`22` unless you changed it) | every run and deploy on an SSH runner. |
| Runner that connects to Zelyq → Zelyq | `443` (Zelyq behind HTTPS) | every run and deploy on it. Nothing comes in to the machine. |
| GitHub / GitLab → Zelyq | `443` (Zelyq behind HTTPS) | push and pull-request triggers. Zelyq must be reachable from the internet, and `ZELYQ_PUBLIC_URL` set to its public address so the webhook URL it shows is right. |
| People → a deploy machine | each app's `host-port` | opening a deployed app. See [Deploy](/docs/environments#ports-and-firewalls). |

On a cloud VM, open these in the provider's firewall too (Google Cloud: **VPC network → Firewall**;
AWS: the instance's **Security group**; Azure: **Network security group**). A runner whose SSH port
is closed fails **Test connection** with a timeout.

**The team's key.** One key per team, made the first time someone opens Runners. Its private half is
encrypted on the Zelyq server and never shown. **New key** makes a new one. The old key keeps working
for 7 days while you add the new one to each machine, or until you press **stop the old key now**.
Ed25519 is the default; RSA 4096 is there for old servers.

## Disk on a runner

On **Runners**, **Disk** shows a machine's free space and how much Zelyq's tools and caches use, with
a **Clear** button for each. Clearing is safe: the next run fetches what it needs again.

## Windows and macOS over SSH

**macOS:** turn on **System Settings → General → Sharing → Remote Login**. Steps run in `bash`;
`zsh` is there too.

**Windows 10/11 and Server 2019+:** install the OpenSSH Server, in an administrator PowerShell:

```powershell
Add-WindowsCapability -Online -Name OpenSSH.Server~~~~0.0.1.0
Start-Service sshd; Set-Service sshd -StartupType Automatic
```

- For a user in the Administrators group, Windows reads keys from
  `C:\ProgramData\ssh\administrators_authorized_keys` (allow only Administrators and SYSTEM on that
  file), not from the user's own `.ssh` folder.
- Steps run in PowerShell 7 (`pwsh`) by default. Install it, or use `shell: powershell` for the
  built-in Windows PowerShell 5.1. `cmd` is not offered as a step shell, because it cannot stop at the
  first failing command.
- A failing program (`npm test` exiting 1) stops the step with that exit code. With Windows PowerShell
  5.1 the step continues and fails at the end, with the last failing exit code.
- Keep the SSH server's default shell (`cmd.exe`): Zelyq's own commands for the run's folder are
  written for it.
