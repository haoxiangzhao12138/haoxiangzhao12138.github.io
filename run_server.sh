#!/usr/bin/env bash
set -euo pipefail

ruby_version="$(cat .ruby-version)"
ruby_bundle="${HOME}/.rubies/ruby-${ruby_version}/bin/bundle"

if [[ -x "${ruby_bundle}" ]]; then
  bundle_cmd="${ruby_bundle}"
else
  bundle_cmd="bundle"
fi

"${bundle_cmd}" _2.3.26_ exec jekyll serve --livereload
