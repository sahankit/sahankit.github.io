#!/bin/zsh
# Uploads the plugin to WordPress.org (first release or an update). Asks for your WordPress.org SVN password.
set -e
HERE=${0:a:h}; SRC=$HERE/toolhq-calculators; WC=$HOME/toolhq-calculators-svn; URL=https://plugins.svn.wordpress.org/toolhq-calculators
command -v svn >/dev/null || { echo "Subversion is missing. Install it first with: brew install subversion"; exit 1; }
V=$(sed -n 's/^Stable tag: *//p' $SRC/readme.txt)
[ "$V" = "$(sed -n 's/^ \* Version: *//p' $SRC/toolhq-calculators.php)" ] || { echo "Version differs between readme.txt and the plugin file"; exit 1; }
if pgrep -f "wordpress-plugin/release.sh" | grep -qvx $$; then echo "An upload is already waiting in another terminal tab. Finish it there, or stop it with Ctrl-C."; exit 1; fi
svn ls $URL/tags | grep -qx "$V/" && { echo "Version $V is already released"; exit 1; }
# A stopped or failed upload leaves its prepared copy behind.
[ -e $WC/tags/$V ] && { svn revert -q -R $WC/tags; rm -rf $WC/tags/$V; }
[ -d $WC/.svn ] && svn update -q $WC || svn checkout -q $URL $WC
rsync -a --delete --exclude .svn --exclude .DS_Store $SRC/ $WC/trunk/
rsync -a --exclude .DS_Store $HERE/wporg-assets/ $WC/assets/
cd $WC
svn status | sed -n 's/^! *//p' | while read -r f; do svn delete -q "$f"; done
svn add -q --force trunk assets
for f in assets/*.png; do svn propset -q svn:mime-type image/png $f; done
svn copy -q trunk tags/$V
svn status
echo; read -q "?Publish version $V on WordPress.org? (y/n) " || { echo; echo "Nothing was published."; svn revert -q -R tags; rm -rf tags/$V; exit 1; }
echo; svn commit --username ankitsah88 --no-auth-cache -m "Release $V"
echo "Done. The page appears in a few minutes: https://wordpress.org/plugins/toolhq-calculators/"
