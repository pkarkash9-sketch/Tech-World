PRAKASH TECH WORLD — 3-second intro

1) Upload prakash_tech_world_intro.gif to the root of your GitHub Pages repository.
2) Add this HTML immediately after the opening <body> tag.
3) Add the CSS and JavaScript before </body>.
4) Test on your phone. Keep a backup of your original index.html first.

HTML:
<div id="ptw-intro" aria-label="Prakash Tech World intro">
  <img src="prakash_tech_world_intro.gif" alt="Prakash Tech World intro">
</div>

CSS:
#ptw-intro {
  position: fixed; inset: 0; z-index: 99999;
  display: grid; place-items: center;
  background: #020817;
  animation: ptwFade 0.5s ease 3s forwards;
}
#ptw-intro img {
  width: 100%; height: 100%;
  object-fit: cover;
}
@keyframes ptwFade {
  to { opacity: 0; visibility: hidden; pointer-events: none; }
}

JavaScript:
<script>
  window.addEventListener('load', function () {
    setTimeout(function () {
      const intro = document.getElementById('ptw-intro');
      if (intro) intro.remove();
    }, 3500);
  });
</script>

Note: This GIF is a 3-second sequence of nine cinematic scenes, not a
photorealistic live-action video. The website intro itself is an overlay;
your existing product pages and WhatsApp order code remain unchanged.
