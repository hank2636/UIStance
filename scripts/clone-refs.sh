#!/usr/bin/env bash
# Clone all external reference repos (skill / prompt source) into tools/
# These are reference material; not tracked in UIStance's git.
set -e
mkdir -p tools
cd tools
clone() { [ -d "$2" ] || git clone --depth 1 --quiet "$1" "$2"; }
clone https://github.com/anthropics/knowledge-work-plugins.git knowledge-work-plugins
clone https://github.com/superdesigndev/superdesign.git superdesign
clone https://github.com/gnurio/refactoring-ui-plugin.git refactoring-ui-plugin
clone https://github.com/educlopez/ui-craft.git ui-craft
clone https://github.com/squizai/CC_skillz_marketplace.git squizai-skillz
clone https://github.com/jnsahaj/tweakcn.git tweakcn
clone https://github.com/abi/screenshot-to-code.git screenshot-to-code
clone https://github.com/stackblitz/bolt.new.git bolt-new
clone https://github.com/enesozturk/dimensional-drawing.git dimensional-drawing
echo "done"
