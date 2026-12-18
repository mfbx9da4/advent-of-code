// Part 1 examples:
// obbvb  -> 16
// roygbv -> 11
// vbgyor -> 30
// vvvvvv -> 35
let input =
  "vobbovyoybbvvryoyovbbrrbvvbbbyvyrboybyoovbybvbbborroovvvbvoyvovoybyybooybyyovvbbyoyroyobryryryyobovbbvyoyyyovorooyorbyobybrovbovoryrybbvvvbrbyoboyrroyybyrbvoorbovvbbryyoobovrobovrbyyyyvbrorryyorroryoyroobrvoyrbrybobbbbrvrrbbvrvvvorrvrovbrrbbrovvyrbovborbrrorybrvrvroyyboobroroorbovrvbrbvvbbooryoyryyvoobrboybvyyrbvyyyobvborvroovyyrybbrrbvobbbbrvrbroybbyyoybvboooobrovrorybovbbyybvvybrrbrbvyrrboboyroyoyybybrbyyrvroyrbrbovbbbbvoyoyrrrybbybbbbybbrrorbobooyoyryybbobobbbbrbbyyvbybrrovybvbrobybbyrvyobyyvrobybroboobrrbyobbvbvbrorvovyobvvovorvbovoroboboyyrobbrvvrbvbovyyoyvboobryyoorboyooybybyoroybobvyorybbrrboboobvobvrrybyvvobrybrrrbbybbyybbvborbbvbbbbvrybbvbrovyvyybroooyoyyrrvoybobybyyobbyvvobobbyyrbbrbvyrbyybboobvrbovyovvboyboyoybboyrvooorboobbboybvyrorryovrbyborrroorrvryyobyyoorvrbyvvyvbovvobvbrryyyybbrbrrybyvrbvrrrryoybrrrbyyvorybrryyobvbbvryryyroyrroooybrybbroovryovbyobybbbbboyrbovyrbrrbryrryrorbbrobbybyobvoybybvbrbyyyyryboobvyyvyy";
// input = "";
const map = "roygbv";

function part1(program: string) {
  // calc the distance to next position
  // add the distance
  let curI = 0;
  let totalDist = 0;
  for (let i = 0; i < program.length; i++) {
    const instruction = program[i];
    let cur = map[curI];
    let nextWaypointI = map.indexOf(instruction);
    let curWaypointI = map.indexOf(cur);
    let diff = nextWaypointI - curWaypointI;
    let dist = diff <= 0 ? map.length + diff : diff;
    totalDist += dist;
    curI = nextWaypointI;
  }
  return totalDist;
}

function part2(program: string) {
  return 0;
}

console.log("part1:", part1(input));
console.log("part2:", part2(input));
