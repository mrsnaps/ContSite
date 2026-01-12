import React from 'react';

export default function App() {
  return (
    <>
      <header className="topContainer ">
        <div className="inner">
          <div className="brand"><img className='icon' src="https://static.wixstatic.com/media/87b01b_c5a5c5c8ddae46feb3ed127aaf36d9c4%7Emv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/87b01b_c5a5c5c8ddae46feb3ed127aaf36d9c4%7Emv2.png" alt="" />
          <h2 className='brand-name'>Continental Club</h2>
          </div>
          {/* <nav className="nav a">
            <a href="#" className="nav a:hover">Home</a>
            <a href="#" className="nav a:hover">About</a>
          </nav> */}
        </div>
      </header>

      <main className="app mainContent">
        <h1 className="text-2xl">
Exclusivity Redefined</h1>
        {/* { <p className="sub-header">Curated access to luxury nightlife</p> } */}
        <img className="img" src="https://static.wixstatic.com/media/87b01b_9ed97b24e8f8427091e182b2ae163bfdf000.jpg/v1/fill/w_602,h_320,al_c,q_80,usm_0.33_1.00_0.00,enc_avif,quality_auto/87b01b_9ed97b24e8f8427091e182b2ae163bfdf000.jpg" alt="Continental Club" />
         <img className="img" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2x1YiUyMGNvbG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60" alt="Continental Club" />
          <img className="img" src="https://images.unsplash.com/photo-1506744038136-46273834b3fb?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8Y2x1YiUyMGNvbG9yfGVufDB8fDB8fHww&auto=format&fit=crop&w=800&q=60" alt="Continental Club" />
      </main>
    </>
  );
}