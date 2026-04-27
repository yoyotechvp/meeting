import React, { useState } from 'react';
import './App.css';
import { speakers } from './data/speakers';
import { agenda } from './data/agenda';
import { mapData } from './data/map';

function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [selectedFloor, setSelectedFloor] = useState(mapData.floors[0].level);

  const sections = [
    { id: 'home', name: '首页' },
    { id: 'speakers', name: '演讲者' },
    { id: 'agenda', name: '议程' },
    { id: 'map', name: '地图' }
  ];

  return (
    <div className="min-h-screen bg-light text-dark">
      {/* 导航栏 */}
      <nav className="bg-white shadow-md fixed w-full z-10">
        <div className="container mx-auto px-4 py-3 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">科技会议2026</div>
          <div className="hidden md:flex space-x-8">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                className={`${activeSection === section.id ? 'text-primary font-semibold' : 'text-gray-600 hover:text-primary'} transition-colors`}
                onClick={(e) => {
                  e.preventDefault();
                  setActiveSection(section.id);
                  document.getElementById(section.id).scrollIntoView({ behavior: 'smooth' });
                }}
              >
                {section.name}
              </a>
            ))}
          </div>
          <div className="md:hidden">
            {/* 移动端菜单按钮 */}
            <button className="text-gray-600 hover:text-primary">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          </div>
        </div>
      </nav>

      {/* 首页 */}
      <section id="home" className="pt-24 pb-16 px-4">
        <div className="container mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">科技会议2026</h1>
          <p className="text-xl text-gray-600 mb-8">探索科技前沿，引领创新未来</p>
          <div className="flex flex-col md:flex-row justify-center gap-4 mb-12">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">日期</h3>
              <p>2026年6月1-2日</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">地点</h3>
              <p>国际会议中心</p>
            </div>
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-xl font-semibold mb-2">主题</h3>
              <p>科技与未来</p>
            </div>
          </div>
          <img 
            src="https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=modern%20technology%20conference%20with%20audience%20and%20speakers&image_size=landscape_16_9" 
            alt="科技会议" 
            className="w-full max-w-4xl mx-auto rounded-lg shadow-lg"
          />
        </div>
      </section>

      {/* 演讲者 */}
      <section id="speakers" className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">演讲嘉宾</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {speakers.map((speaker) => (
              <div key={speaker.id} className="bg-white p-6 rounded-lg shadow-md">
                <img 
                  src={speaker.avatar} 
                  alt={speaker.name} 
                  className="w-32 h-32 object-cover rounded-full mx-auto mb-4"
                />
                <h3 className="text-xl font-semibold text-center mb-1">{speaker.name}</h3>
                <p className="text-primary text-center mb-1">{speaker.title}</p>
                <p className="text-gray-600 text-center mb-4">{speaker.organization}</p>
                <p className="text-gray-600 text-center">{speaker.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 议程 */}
      <section id="agenda" className="py-16 px-4">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">会议议程</h2>
          {agenda.map((day, index) => (
            <div key={index} className="mb-12">
              <h3 className="text-2xl font-semibold mb-6">{day.day} ({day.date})</h3>
              <div className="space-y-4">
                {day.sessions.map((session, sessionIndex) => (
                  <div key={sessionIndex} className="bg-white p-4 rounded-lg shadow-md flex flex-col md:flex-row md:items-center">
                    <div className="md:w-1/4 font-semibold mb-2 md:mb-0">{session.time}</div>
                    <div className="md:w-1/2 mb-2 md:mb-0">
                      <h4 className="font-medium">{session.title}</h4>
                      {session.speaker && <p className="text-gray-600">{session.speaker}</p>}
                    </div>
                    <div className="md:w-1/4 text-right text-gray-600">{session.location}</div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 地图 */}
      <section id="map" className="py-16 px-4 bg-gray-50">
        <div className="container mx-auto">
          <h2 className="text-3xl font-bold text-center mb-12">活动地图</h2>
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-xl font-semibold mb-4">{mapData.venue}</h3>
            <p className="text-gray-600 mb-6">{mapData.address}</p>
            <div className="mb-6">
              <label className="block text-gray-700 mb-2">选择楼层</label>
              <select 
                className="w-full p-2 border rounded"
                value={selectedFloor}
                onChange={(e) => setSelectedFloor(e.target.value)}
              >
                {mapData.floors.map((floor, index) => (
                  <option key={index} value={floor.level}>{floor.level}</option>
                ))}
              </select>
            </div>
            <div className="relative w-full h-96 border rounded-lg bg-gray-100">
              {/* 简单的地图可视化 */}
              {mapData.floors.find(floor => floor.level === selectedFloor)?.areas.map((area) => (
                <div 
                  key={area.id}
                  className="absolute bg-primary bg-opacity-30 border border-primary rounded flex items-center justify-center"
                  style={{
                    left: `${area.position.x}%`,
                    top: `${area.position.y}%`,
                    width: `${area.size.width}%`,
                    height: `${area.size.height}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                >
                  <div className="text-center">
                    <div className="font-semibold">{area.name}</div>
                    <div className="text-xs text-gray-600">{area.description}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 页脚 */}
      <footer className="bg-dark text-white py-8 px-4">
        <div className="container mx-auto text-center">
          <p className="mb-4">科技会议2026 © 2026</p>
          <p className="text-gray-400">探索科技前沿，引领创新未来</p>
        </div>
      </footer>
    </div>
  );
}

export default App