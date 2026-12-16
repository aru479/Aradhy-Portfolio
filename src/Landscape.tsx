import { memo } from 'react';

// The layers share a 1600 × 550 coordinate system. Fixed seeds give every
// visitor the same skyline and keep the artwork still across React renders.
type Point = [number, number];
const points = (list: Point[]) => list.map(([x, y]) => Math.round(x) + ',' + Math.round(y)).join(' ');
function randomFrom(seed: number) {
  return () => {
    seed = Math.imul(seed, 1664525) + 1013904223;
    return (seed >>> 0) / 4294967296;
  };
}

function ridge(anchors: Point[], seed: number, roughness: number) {
  const next = randomFrom(seed);
  const edge: Point[] = [];
  function connect(a: Point, b: Point) {
    const span = b[0] - a[0];
    if (span < 3) { edge.push(a); return; }
    const mid: Point = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + (next() - .5) * roughness * Math.pow(span, .67)];
    connect(a, mid);
    connect(mid, b);
  }
  anchors.slice(1).forEach((b, i) => connect(anchors[i], b));
  edge.push(anchors[anchors.length - 1]);
  return edge;
}

function range(anchors: Point[], seed: number, roughness: number, fill: string, light?: string) {
  const edge = ridge(anchors, seed, roughness);
  const next = randomFrom(seed + 31);
  let snow = '';
  if (light) {
    // Leave broken streaks of light down the west faces.
    for (let i = 3; i < edge.length - 8; i += 2) {
      const [x, y] = edge[i];
      if (edge[i - 3][1] < y || y > 342 || next() < .21) continue;
      const depth = (4 + Math.pow(next(), 2) * 90) * (1.3 - y / 380);
      snow += 'M' + points([edge[i - 2], edge[i], edge[i + 2],
        [x - depth * .25, y + depth * .4], [x - depth * .16, y + depth * .34],
        [x - depth * .94, y + depth], [x - depth * .55, y + depth * .49],
        [x - depth * .91, y + depth * .65]]) + 'Z';
    }
  }
  return <g fill={fill}>
    <path d={'M' + points(edge) + 'V560H-5Z'}/>
    {snow && <path fill={light} d={snow}/>}
  </g>;
}

function pine(seed: number) {
  const next = randomFrom(seed);
  function branches(side: number): Point[] {
    const sidePoints: Point[] = [];
    for (let y = 6; y <= 88; y += 4) {
      const spread = side * (y * .22 + 1) * (.7 + next() * .45);
      sidePoints.push([spread * .32, y - 4], [spread * .8, y], [spread, y + 4], [spread * .61, y + 2]);
    }
    return sidePoints;
  }
  return 'M0 0L' + points([...branches(1), [2, 88], [1, 102], [-1, 102], [-2, 88], ...branches(-1).reverse()]) + 'Z';
}

function forest(anchors: Point[], seed: number, fill: string, height: number, spacing: number) {
  const next = randomFrom(seed);
  const edge = ridge(anchors, seed, .7);
  const trees = [];
  for (let i = 0; i < edge.length; i += spacing) {
    const [x, y] = edge[i];
    const h = height * (.14 + .86 * next() ** 2) * (.48 + Math.abs(x - 800) / 910);
    const w = h * (.7 + .6 * next());
    trees.push(<use key={i} href={'#fir' + i % 3} transform={'translate(' + Math.round(x) + ' ' + Math.round(y - h * .78) + ') scale(' + (w / 100).toFixed(2) + ' ' + (h / 100).toFixed(2) + ')'}/>);
  }
  return <g fill={fill}><path d={'M' + points(edge) + 'V560H-5Z'}/>{trees}</g>;
}

export const Landscape = memo(function Landscape() {
  return <svg className="mountains" viewBox="0 0 1600 550" preserveAspectRatio="none" aria-hidden="true">
    <defs>
      {[0, 1, 2].map(i => <path key={i} id={'fir' + i} d={pine(246 * i + 7)}/>)}
      <linearGradient id="snow-cap" x2="0" y2="1">
        <stop stopColor="#809fca"/><stop offset=".67" stopColor="#c1d3de"/>
      </linearGradient>
      <linearGradient id="lake" x2=".2" y2="1">
        <stop stopColor="#98b7d6"/><stop offset="1" stopColor="#d9e1df"/>
      </linearGradient>
      <linearGradient id="foothills" x2=".05" y2="1">
        <stop stopColor="#345fa6"/><stop offset="1" stopColor="#6290c5"/>
      </linearGradient>
    </defs>
    <g className="far-peaks">
      {range([[-5,317],[42,296],[193,380],[332,362],[415,394],[617,309],[729,262],[786,287],[882,225],[918,243],[1025,162],[1082,216],[1171,171],[1240,234],[1460,178],[1530,156],[1605,183]], 55, 2.2, '#c6d3de', '#f8f4e9')}
      {range([[-5,345],[150,418],[353,414],[516,379],[673,327],[783,337],[920,261],[991,302],[1106,205],[1163,240],[1289,144],[1332,166],[1435,54],[1452,81],[1482,103],[1504,98],[1567,159],[1605,142]], 265, 2.3, 'url(#snow-cap)', '#eef0e9')}
      {range([[-5,348],[77,333],[207,389],[270,383],[448,425],[600,366],[724,381],[846,332],[922,350],[1112,273],[1182,298],[1299,211],[1355,230],[1440,183],[1508,192],[1563,151],[1605,161]], 12, 1.4, '#789dce', '#afc6dc')}
      {range([[-5,361],[115,393],[180,383],[348,434],[470,432],[590,418],[692,382],[779,388],[890,363],[1033,348],[1146,294],[1190,308],[1373,238],[1510,215],[1605,172]], 992, .9, 'url(#foothills)')}
      <path fill="url(#lake)" d="M0 396H1054l-81 7 48 3-136 17 83 9-8 75H0Z"/>
      <path stroke="#f7ecda" opacity=".65" d="M694 410h151m-113 7h40m46 1h65m-200 13h175m-287-5h117m103 11h78"/>
    </g>
    <g className="blue-forest">
      {forest([[-5,342],[122,368],[272,416],[378,430],[511,431],[677,461],[818,451],[967,419],[1130,384],[1260,352],[1459,309],[1605,246]], 462, '#254f91', 19, 2)}
      {forest([[-5,380],[156,418],[297,433],[415,461],[568,486],[714,500],[893,472],[1044,446],[1260,393],[1390,391],[1605,306]], 562, '#173e79', 41, 3)}
    </g>
    {forest([[-5,415],[80,426],[186,468],[325,472],[470,504],[645,523],[819,512],[986,482],[1125,467],[1351,432],[1475,413],[1605,394]], 61, '#0d2d5a', 83, 5)}
    {forest([[-5,447],[115,483],[236,493],[483,531],[706,548],[919,529],[1066,523],[1356,484],[1505,464],[1605,425]], 721, '#0a203e', 103, 8)}
  </svg>;
});
