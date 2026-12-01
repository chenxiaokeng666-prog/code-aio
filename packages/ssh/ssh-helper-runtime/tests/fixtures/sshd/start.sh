#!/bin/sh
set -eu
ssh-keygen -q -t ed25519 -N '' -f /etc/ssh/ssh_host_ed25519_key
install -d -m 700 -o code-aio -g code-aio /home/code-aio/.ssh
install -m 600 -o code-aio -g code-aio /fixture-key.pub /home/code-aio/.ssh/authorized_keys
install -d -m 700 -o code-aio -g code-aio /home/code-aio/workspace
exec /usr/sbin/sshd -D -e -f /etc/ssh/sshd_config
