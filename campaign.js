// Each wave is a separate sequence of enemy lanes; 0/1/2 = lane, b/x/s = bot/box/sign.
const campaignSpecs=[
 ['香榭大道','先在第一路放風陣扇，接著補第二、三路。',5,100,3,[]],
 ['木牌巷口','掃地機從左右兩路交替來。',5,105,3,['0b 2b 0b 2x','2b 0x 2x 1b','0x 2s 1x 0b']],
 ['紅色暗號','第二路先來一排外送箱，留羽扇解圍。',5,108,3,['1b 1x 0b 1x','1x 2b 1s 1x','0x 1x 2s 1x 1b']],
 ['公車驛站','三路輪流進攻，別把道具都放同一路。',5,110,3,['0b 1b 2b 0x 1x 2x','2x 1b 0x 2s 1x','0s 1x 2x 0b 1s']],
 ['苔蘚小徑','開局能量較少，先穩住再補防線。',5,85,3,['2b 2b 0b 2x','1b 2x 0x 2s 1x','0x 1x 2x 2s 0s']],
 ['軍師食堂','腳程快的外送箱接連衝進來。',5,120,4,['0x 1x 2x 0x 2x','1x 2b 0x 1x 2s','2x 0x 1x 2x 0s','1s 1x 2x']],
 ['門後有光','耐久只有四點，小心電子看板混在隊伍裡。',4,115,4,['0b 2b 1s 0x 1x','2s 0x 1s 2b 0x','1x 2s 0s 2x 1x','0s 1s 2x']],
 ['無聲之聲','來敵改走外側兩路，注意第三路突然加速。',4,125,4,['0b 2x 0x 2x 2x','2s 0x 1b 2x 0x','0s 2x 2x 1s 0x','2s 2x 1x 0x']],
 ['深夜村口','前半段較慢，末兩波會突然大批進攻。',4,135,4,['1b 0x 2b 1s','0s 1x 2s 0x 1x','2x 0s 1x 2x 0x 1s','1x 1s 2x 2s 0x 0s']],
 ['黎明決戰','五波攻勢，每路都有電子看板，留一手羽扇。',4,145,5,['0x 1x 2x 0s 1x','2s 0x 1s 2x 0x','1x 2x 0s 1s 2x','0x 1s 2s 0x 1x 2x','0s 1s 2s 0x 1x 2x']]
];
const enemyCode={b:'bot',x:'box',s:'sign'};
const campaign=campaignSpecs.map(([name,hint,life,energy,waves,patterns],i)=>{const interval=i<4?2.75:i<7?2.45:2.2;const waveSpan=i<5?18:17;const schedule=patterns.flatMap((pattern,w)=>pattern.split(' ').map((entry,p)=>[2+w*waveSpan+p*interval,Number(entry[0]),enemyCode[entry[1]]]));return{name,hint,life,energy,waves,waveSpan,schedule}});