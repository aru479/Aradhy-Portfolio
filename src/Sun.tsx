const asset=import.meta.env.BASE_URL+'assets/';
export function Sun({portrait=false}:{portrait?:boolean}){
  return <div className="sun" aria-hidden="true">
    <img className="corona" src={asset+'corona.jpg'} alt="" />
    <div className="meridian"/><div className="orbit"><i/></div>
    {portrait && <div className="umbra"><img src={asset+'aradhy-portrait.webp'} alt=""/></div>}
  </div>
}
