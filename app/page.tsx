import Effects from "./effects";

export default function Home() {
  return (
    <>

<header className="hero">
<nav className="nav"><b>Kafila Run</b><div><a href="#how">How to play</a><a href="/privacy-policy">Privacy</a></div></nav>
<div className="grass"></div><div className="road"><span className="lane a"></span><span className="lane b"></span></div>
<div className="heroin">
<span className="label tag">Android · closed test</span>
<h1>Keep the march going.</h1>
<p>One thumb. Three lanes. How far can you run?</p>
<div className="ctas"><span className="btn go soon" aria-disabled="true">Google Play – coming soon</span><a className="btn" href="#how">See how to play</a></div>
<div className="phone"><img src="/img/gameplay.png" width="700" height="1400" alt="Kafila Run gameplay: a flag-bearer leads the march down a three-lane road toward an officer and a barricade" /></div>
</div></header>
<section id="how"><div className="wrap"><h2>Three moves. That's it.</h2>
<div className="swipes">
<div className="card l"><span className="arrow" aria-hidden="true">←</span><h3>Swipe left</h3><p>Slide into the left lane to dodge what's coming.</p></div>
<div className="card r"><span className="arrow" aria-hidden="true">→</span><h3>Swipe right</h3><p>Back to the right lane. The march follows you.</p></div>
<div className="card u"><span className="arrow" aria-hidden="true">↑</span><h3>Swipe up</h3><p>Hop barricades, then land running. The road only speeds up.</p></div>
</div></div></section>
<section className="obs"><div className="wrap"><h2>Officers can't be jumped.</h2>
<div className="obsgrid">
<div className="card hop"><div className="draw"><div className="barr"></div></div><span className="chip">Hop it</span><h3>Barricades</h3><p>Swipe up and sail over. Time it right.</p></div>
<div className="card nohop"><div className="draw"><div className="off"></div></div><span className="chip">No hopping</span><h3>Officers</h3><p>Too tall, too solid. Change lanes or the march stops.</p></div>
<div className="card dodge"><div className="draw"><div className="crowd"><i></i><i></i><i></i></div></div><span className="chip">Keep going</span><h3>The kafila</h3><p>Your crowd trails behind you. Don't lose the line.</p></div>
</div></div></section>
<section><div className="wrap"><div className="feat">
<div className="card"><h3>Offline</h3><p>No signal needed. Play anywhere.</p></div>
<div className="card"><h3>No ads</h3><p>Not a single banner or video.</p></div>
<div className="card"><h3>No account</h3><p>Open it and run. No sign-up.</p></div>
<div className="card"><h3>No data</h3><p>Your best score stays on your phone.</p></div>
</div></div></section>
<section className="band"><div className="wrap"><h2>Ready to run?</h2><p>Kafila Run is in closed testing on Google Play.</p><span className="btn soon" aria-disabled="true">Google Play – coming soon</span></div></section>
<footer><div className="wrap"><span>Original cartoon satire; no real person, party or event.</span><span><a href="/privacy-policy">Privacy</a> · <a href="/terms">Terms</a> · © Kafila Run</span></div></footer>


      <Effects />
    </>
  );
}
