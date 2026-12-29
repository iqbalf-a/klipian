/* The upload marks per platform (ui/js/workspace/uploads.js): node tests/uploads.test.js */
const assert = require("assert");
const { UPLOAD_PLATFORMS, uploadOf, platformStatus, UPLOAD_FILTERS, matchesUploadFilter } = require("../ui/js/workspace/uploads.js");

let n = 0;
const eq = (got, want, what) => { n++; assert.deepStrictEqual(got, want, `${what}: got ${JSON.stringify(got)}, wanted ${JSON.stringify(want)}`); };
const v = (yt, tt, ig) => ({ uploadsView: { youtube: { state: yt }, tiktok: { state: tt }, instagram: { state: ig } } });

const gurita = v("done", "none", "none"), sched = v("scheduled", "done", "none");
eq(uploadOf({}, "tiktok").state, "none", "a clip with no view is not uploaded anywhere");
eq(UPLOAD_PLATFORMS.map((p) => platformStatus(gurita, p.key).text), ["Uploaded", "Not uploaded", "Not uploaded", "Not uploaded"], "each platform has its own words");
eq(platformStatus(sched, "youtube").text, "Scheduled", "scheduled has its own word");
eq(platformStatus({ fileUrl: "/v.mp4" }, "tiktok").action, "upload", "a video that is nowhere can be uploaded");
eq(platformStatus({}, "tiktok").action, "", "no video file, no upload button");
eq(platformStatus({ fileUrl: "/v.mp4", sends: { tiktok: "inbox" } }, "tiktok"), { state: "inbox", text: "In TikTok inbox", action: "check" }, "a video in the inbox is not sent twice");
eq(platformStatus({ fileUrl: "/v.mp4", sends: { tiktok: "done" } }, "tiktok").action, "upload", "a cleared mark allows a new upload");
eq(platformStatus({ ...sched, sends: { tiktok: "inbox" } }, "tiktok").text, "Uploaded", "the mark wins over the queue");

eq(matchesUploadFilter(gurita, ""), true, "no filter keeps all");
eq(matchesUploadFilter(gurita, "tiktok:none"), true, "gurita is not on TikTok");
eq(matchesUploadFilter(gurita, "youtube:none"), false, "gurita is on YouTube");
eq(matchesUploadFilter(gurita, "youtube:done"), true, "uploaded on YouTube");
eq(matchesUploadFilter(sched, "youtube:none"), true, "scheduled is not uploaded yet");
eq(matchesUploadFilter(sched, "youtube:done"), false, "scheduled is not uploaded");
eq(matchesUploadFilter(sched, "tiktok:done"), true, "TikTok done");
eq(UPLOAD_FILTERS.length, 9, "all + 4 platforms x 2");
console.log(`uploads: ${n} checks ok`);
