<!-- A playful way back to the top, shown after the last section. -->
<p class="nq-giant" aria-hidden="true">Netquor</p>
<div class="nq-totop"><a href="#top" onclick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" }); }}>Woah, that is a lot of network. Take me to the top <span aria-hidden="true">&uarr;</span></a></div>
