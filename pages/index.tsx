import Head from 'next/head'

export default function Home() {
  return (
    <div className="container">
      <Head>
        <title>FlexFix</title>
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <header className="header">
        <h1>Recover Stronger. Perform Longer.</h1>
        <p>FlexFix — Guided Recovery for Athletes</p>
      </header>

      <main>
        <div className="card">
          <h2>Join the beta</h2>
          <form onSubmit={(e) => { e.preventDefault(); alert('Captured. Wire this to Supabase.'); }}>
            <label>Email</label><br/>
            <input type="email" required placeholder="you@athlete.com" style={{padding:'10px',width:'100%',marginTop:8,borderRadius:8,border:'1px solid #ccc'}}/>
            <div style={{height:12}}/>
            <button className="btn" type="submit">Join Waitlist</button>
          </form>
        </div>

        <div className="card">
          <h2>Demo prototype</h2>
          <p>Click through the app flow.</p>
          <a className="btn secondary" href="/prototype/index.html">Open prototype</a>
        </div>
      </main>
    </div>
  )
}
