import React from 'react';
import {Link} from 'react-router-dom';
import {PortfolioShell} from '../components/portfolio-v2/PortfolioShell.jsx';

export default function NotFoundV2(){
 return <PortfolioShell active="none"><main id="main" tabIndex={-1}><section className="wrap" style={{paddingBlock:'clamp(64px,12vw,160px)'}}><p>Error / 404</p><h1 style={{margin:'12px 0 20px',fontSize:'clamp(36px,6vw,72px)'}}>Page not found</h1><p lang="th">ไม่พบหน้านี้ ลองกลับไปดูผลงานทั้งหมด</p><div className="actions" style={{marginTop:24}}><Link className="button primary" to="/works">Explore my work ↗</Link><Link className="button" to="/">Home</Link></div></section></main></PortfolioShell>;
}
