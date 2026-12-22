// 可互动智能设备注册表（世界坐标与场景实体摆放一致，见 FarmScene/terrain/greenhouse）
export const DEVICES = [
  { id: 'ghCtrl', name: '温室控制箱', icon: '🎛', pos: [-13, 1.6, 7.8], radius: 3.2, keys: ['shade', 'lights', 'fans', 'spray'] },
  { id: 'soilS01', name: '土壤传感器 S-01', icon: '🌱', pos: [-35.4, 1.2, -4.2], radius: 2.6, keys: [], readonly: true },
  { id: 'weather', name: '园区气象站', icon: '🌤', pos: [4, 1.5, 20], radius: 3, keys: [], readonly: true },
  { id: 'fert', name: '水肥一体机', icon: '🧪', pos: [-10, 1.2, 10], radius: 3.2, keys: ['spray'] },
  { id: 'gSpray', name: '菜园喷灌首部', icon: '💦', pos: [22, 0.9, 19], radius: 6, keys: ['gardenSpray'] },
  { id: 'bugLamp', name: '菜园灭虫灯', icon: '🪲', pos: [11, 1.5, 19], radius: 2.5, keys: ['bugs'] },
  { id: 'factCtrl', name: '植物工厂控制柜', icon: '🏭', pos: [32.5, 1.2, -12], radius: 3, keys: ['fLights', 'fFans', 'fNutrient'] }
]

// 各设备可接管设备的展示元数据（与 DeviceControls 文案一致）
export const DEVICE_META = {
  shade: { label: '遮阳帘', icon: '🁍', on: (s) => s.gh.shadeDeploy > 0.5 },
  lights: { label: '补光灯', icon: '💡', on: (s) => s.gh.lightsOn },
  fans: { label: '风机', icon: '🌀', on: (s) => s.gh.fansOn },
  spray: { label: '喷淋', icon: '💧', on: (s) => s.gh.irrigating },
  gardenSpray: { label: '喷灌', icon: '💦', on: (s) => s.garden.sprinklersOn },
  bugs: { label: '灭虫灯', icon: '🪲', on: (s) => s.garden.bugsOn },
  fLights: { label: 'LED 补光', icon: '🌈', on: (s) => s.factory.lightsOn },
  fFans: { label: '通风空调', icon: '🌀', on: (s) => s.factory.fansOn },
  fNutrient: { label: '营养液泵', icon: '🧪', on: (s) => s.factory.nutrientOn }
}

// 只读设备的实时读数（从 farm.snap 取）
export function deviceReads(id, s) {
  switch (id) {
    case 'ghCtrl':
      return [['棚内温度', s.gh.temp.toFixed(1) + '°C'], ['棚内湿度', s.gh.humidity.toFixed(0) + '%'], ['遮阳开度', Math.round(s.gh.shadeDeploy * 100) + '%'], ['光照', (s.env.lux / 1000).toFixed(1) + ' klux']]
    case 'soilS01':
      return [['土温', s.soilSensor.temp.toFixed(1) + '°C'], ['含水', s.soilSensor.moisture.toFixed(0) + '%'], ['EC', s.soilSensor.ec.toFixed(1) + ' mS/cm'], ['pH', s.soilSensor.ph.toFixed(1)], ['电量', s.soilSensor.battery.toFixed(0) + '%']]
    case 'weather':
      return [['温度', s.env.temp.toFixed(1) + '°C'], ['湿度', s.env.humidity.toFixed(0) + '%'], ['光照', (s.env.lux / 1000).toFixed(1) + ' klux'], ['CO₂', s.env.co2.toFixed(0) + ' ppm'], ['天气', { sunny: '晴', cloudy: '多云', rain: '降雨' }[s.weather]]]
    case 'fert':
      return [['土壤湿度', s.env.soil.toFixed(0) + '%'], ['EC', s.soilSensor.ec.toFixed(1) + ' mS/cm'], ['今日用水', s.stats.water.toFixed(0) + ' m³'], ['配肥比', 'A:3.2 B:2.8']]
    case 'gSpray':
      return [['土壤湿度', s.env.soil.toFixed(0) + '%'], ['喷头', '4 组 · 轮灌'], ['今日用水', s.stats.water.toFixed(0) + ' m³']]
    case 'bugLamp':
      return [['灯头', '2 盏 · 365nm'], ['状态', s.garden.bugsOn ? '夜间诱虫中' : '白天待机'], ['今日诱虫', '约 ' + (s.garden.bugsOn ? 240 : 180) + ' 只']]
    case 'factCtrl':
      return [['舱温', s.factory.temp.toFixed(1) + '°C'], ['LED 功率', (s.factory.lightsOn ? 42 : 0) + ' kW'], ['光照期', '06:00–22:00'], ['循环周期', '2h 一轮 / 30min']]
    default:
      return []
  }
}
