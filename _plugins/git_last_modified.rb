# Liquid filter: date of the last git commit that touched a file.
#
#   {{ page.path | git_last_modified | date: "%B %-d, %Y" }}
#
# Falls back to the file's modification time when git has no history for it
# (e.g. a new, uncommitted file). The CI checkout needs the full history
# (fetch-depth: 0), otherwise every file reports the latest commit's date.
require "open3"
require "time"

module GitLastModified
  def git_last_modified(path)
    site = @context.registers[:site]
    full = File.join(site.source, path.to_s)
    out, status = Open3.capture2("git", "-C", site.source, "log", "-1", "--format=%cI", "--", path.to_s)
    stamp = out.strip
    return Time.parse(stamp) if status.success? && !stamp.empty?
    File.exist?(full) ? File.mtime(full) : Time.now
  rescue StandardError
    Time.now
  end
end

Liquid::Template.register_filter(GitLastModified)
