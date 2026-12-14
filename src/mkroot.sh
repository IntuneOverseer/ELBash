set -e
cd /home/claude
rm -rf img; cp -a root img
cd img
cp ../src/guest/init init; install -m755 ../src/guest/elb-agent usr/local/sbin/elb-agent; chmod 755 init
cp ../src/guest/elbash.sh etc/elbash.sh

echo '. /etc/elbash.sh' >> etc/skel/.bashrc
chroot . useradd -m -s /bin/bash -G sudo aluno
echo -e 'aluno:aluno\nroot:root' | chroot . chpasswd
printf 'Bem-vindo ao ELBash. Digite  ajuda  para começar.\n' > etc/motd
rm -f etc/update-motd.d/* etc/legal
echo elbash > etc/hostname; printf '127.0.0.1 localhost elbash\n' > etc/hosts
: > etc/fstab
rm -rf usr/share/doc usr/share/locale/* usr/share/i18n usr/share/man/man[23] usr/share/man/?? usr/share/man/??_* var/lib/apt/lists/* var/cache/apt/* var/cache/debconf/*-old usr/lib/apt usr/bin/apt-ftparchive usr/share/bug usr/share/lintian usr/include etc/sudoers.d/README; touch home/aluno/.sudo_as_admin_successful; chroot . chown aluno:aluno /home/aluno/.sudo_as_admin_successful
rm -rf var/cache/man var/cache/apt usr/lib/apt usr/bin/apt* usr/lib/i386-linux-gnu/libapt* usr/lib/i386-linux-gnu/libgnutls* usr/bin/gpgv usr/bin/localedef usr/lib/udev lib/udev lib/systemd/system* usr/lib/systemd usr/share/zoneinfo/[B-Z]*/ usr/share/zoneinfo/A[f-z]*/ usr/share/debconf usr/share/i18n usr/share/zsh usr/share/bash-completion/completions/apt* sbin/debugfs sbin/e2fsck sbin/mke2fs sbin/resize2fs sbin/tune2fs usr/share/man/man1/apt* usr/share/man/man8/apt*
rm -rf dev/*; mkdir -p dev proc sys tmp
node ../src/mkajuda.js .
cat ../src/guest/elb-lang.sh >> etc/bash.bashrc
mkdir -p usr/share/locale/pt_BR/LC_MESSAGES; cp ../src/guest/pt_BR/*.mo usr/share/locale/pt_BR/LC_MESSAGES/
find . | cpio -o -H newc --quiet | gzip -9 > ../dl/initramfs.gz
