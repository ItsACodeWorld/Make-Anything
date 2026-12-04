import { useState } from 'react';
import { Lightbulb, Image as ImageIcon, Pencil, ChevronDown, Search, Menu, X } from 'lucide-react';

interface Project {
  id: string;
  title: string;
  description: string;
  parts: number;
  date: string;
  author: string;
  image: string;
  bom: { name: string; qty: number; price: number; desc: string }[];
  wiring: string;
  instructions: string[];
}

const communityProjects: Project[] = [
  {
    id: '1',
    title: 'VR Headset Bridge',
    description: 'Custom bridge for mounting accessories on VR headset',
    parts: 8,
    date: 'May 2025',
    author: 'maker_pro',
    image: 'https://images.unsplash.com/photo-1593508512255-86ab42a8e620?w=400&h=300&fit=crop',
    bom: [
      { name: '3D Printed Bridge', qty: 1, price: 5, desc: 'Custom mount' },
      { name: 'Screws M3', qty: 4, price: 1, desc: 'Fasteners' },
    ],
    wiring: 'No electronics',
    instructions: ['Print the bridge', 'Attach to headset', 'Secure accessories'],
  },
  {
    id: '2',
    title: 'Smart Mirror System',
    description: 'Raspberry Pi powered smart mirror with weather and calendar',
    parts: 12,
    date: 'Apr 2025',
    author: 'tech_wizard',
    image: 'https://images.unsplash.com/photo-1558002038-1055907df827?w=400&h=300&fit=crop',
    bom: [
      { name: 'Raspberry Pi 4', qty: 1, price: 55, desc: 'Main controller' },
      { name: 'Two-way mirror', qty: 1, price: 30, desc: 'Display surface' },
      { name: 'Monitor', qty: 1, price: 80, desc: 'Behind mirror' },
    ],
    wiring: 'Pi to monitor HDMI, power supply',
    instructions: ['Assemble frame', 'Install Pi and software', 'Calibrate display'],
  },
  {
    id: '3',
    title: 'Electric Motorcycle Conversion',
    description: 'Convert gas motorcycle to electric',
    parts: 25,
    date: 'Mar 2025',
    author: 'ev_builder',
    image: 'https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=400&h=300&fit=crop',
    bom: [
      { name: 'Hub Motor', qty: 1, price: 400, desc: 'Drive system' },
      { name: 'Battery Pack 72V', qty: 1, price: 1200, desc: 'Power source' },
      { name: 'Controller', qty: 1, price: 200, desc: 'Speed control' },
    ],
    wiring: 'Battery -> Controller -> Motor, with safety disconnects',
    instructions: ['Remove engine', 'Install motor and battery', 'Wire controller', 'Test safely'],
  },
  {
    id: '4',
    title: 'Box Walking Droid',
    description: 'ESP32 controlled walking robot',
    parts: 15,
    date: 'Feb 2025',
    author: 'robot_fan',
    image: 'https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=400&h=300&fit=crop',
    bom: [
      { name: 'ESP32', qty: 1, price: 8, desc: 'Controller' },
      { name: 'Servos SG90', qty: 4, price: 12, desc: 'Leg actuators' },
      { name: 'PCA9685', qty: 1, price: 5, desc: 'Servo driver' },
    ],
    wiring: 'ESP32 to PCA9685 I2C, servos to driver channels',
    instructions: ['Print body', 'Assemble legs', 'Wire electronics', 'Upload code', 'Test gait'],
  },
];

function generateProject(prompt: string): Project {
  const lower = prompt.toLowerCase();
  let title = prompt.slice(0, 40) + (prompt.length > 40 ? '...' : '');
  let bom = [
    { name: 'ESP32 DevKit', qty: 1, price: 8, desc: 'Main microcontroller' },
    { name: 'Breadboard', qty: 1, price: 5, desc: 'Prototyping' },
    { name: 'Jumper Wires', qty: 1, price: 3, desc: 'Connections' },
    { name: 'Power Supply 5V', qty: 1, price: 10, desc: 'Power' },
  ];
  let wiring = 'Connect ESP32 to components via breadboard. Power to 5V and GND. Specific pins based on design.';
  let instructions = [
    'Gather all parts from BOM',
    'Assemble electronics on breadboard following wiring',
    'Design and 3D print enclosure if needed',
    'Upload firmware (use Arduino IDE or PlatformIO)',
    'Test functionality and iterate',
    'Finalize assembly',
  ];

  if (lower.includes('drone') || lower.includes('quad')) {
    title = 'Custom Drone';
    bom = [
      { name: 'Flight Controller', qty: 1, price: 25, desc: 'Main brain' },
      { name: 'Motors 2205', qty: 4, price: 40, desc: 'Propulsion' },
      { name: 'ESCs', qty: 4, price: 30, desc: 'Motor drivers' },
      { name: 'Propellers', qty: 4, price: 10, desc: 'Thrust' },
      { name: 'Battery 3S', qty: 1, price: 35, desc: 'Power' },
      { name: 'Frame', qty: 1, price: 20, desc: 'Structure' },
    ];
    wiring = 'FC to ESCs, ESCs to motors, battery to FC and ESCs with proper connectors. Include receiver.';
    instructions = ['Assemble frame', 'Mount motors and ESCs', 'Install FC', 'Wire everything carefully', 'Calibrate and test fly'];
  } else if (lower.includes('robot') || lower.includes('arm')) {
    title = 'Robotic Arm';
    bom.push({ name: 'Servos', qty: 5, price: 25, desc: 'Joints' });
    wiring += ' Servos controlled via PCA9685 or direct PWM.';
  }

  return {
    id: Date.now().toString(),
    title,
    description: `AI-generated design for: ${prompt}`,
    parts: bom.length,
    date: new Date().toLocaleDateString(),
    author: 'You',
    image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?w=400&h=300&fit=crop',
    bom,
    wiring,
    instructions,
  };
}

export default function App() {
  const [prompt, setPrompt] = useState('');
  const [currentProject, setCurrentProject] = useState<Project | null>(null);
  const [activeTab, setActiveTab] = useState<'info' | 'bom' | 'wiring' | 'mech' | 'instructions'>('info');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleGenerate = () => {
    if (!prompt.trim()) return;
    setIsGenerating(true);
    setTimeout(() => {
      const project = generateProject(prompt);
      setCurrentProject(project);
      setIsGenerating(false);
      setPrompt('');
    }, 1500);
  };

  return (
    <div className="min-h-screen grid-bg text-white">
      {/* Header */}
      <header className="flex items-center justify-between px-6 py-4">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded flex items-center justify-center">
            <span className="text-blue-600 font-bold text-xl">M</span>
          </div>
          <span className="text-xl font-bold tracking-wider">MAKE ANYTHING</span>
        </div>
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#" className="hover:underline">ABOUT</a>
          <a href="#" className="hover:underline">PRICING</a>
          <a href="#" className="hover:underline">COMMUNITY</a>
          <a href="#" className="hover:underline">FAQ</a>
        </nav>
        <button className="bg-white text-blue-600 px-4 py-2 rounded-full text-sm font-medium">SIGN IN</button>
      </header>

      {!currentProject ? (
        <>
          {/* Hero */}
          <main className="flex flex-col items-center justify-center px-4 pt-16 pb-8">
            <h1 className="text-5xl md:text-7xl font-bold tracking-tight mb-8 text-center">MAKE ANYTHING</h1>
            <div className="w-full max-w-2xl bg-white rounded-2xl shadow-2xl p-2">
              <textarea
                value={prompt}
                onChange={(e) => setPrompt(e.target.value)}
                placeholder="Ask Make Anything to design..."
                className="w-full p-4 text-gray-800 text-lg resize-none outline-none rounded-t-xl"
                rows={2}
                onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), handleGenerate())}
              />
              <div className="flex items-center justify-between px-4 py-2 border-t">
                <div className="flex gap-2">
                  <button className="p-2 text-gray-500 hover:text-gray-700"><Lightbulb size={18} /></button>
                  <button className="p-2 text-gray-500 hover:text-gray-700"><ImageIcon size={18} /></button>
                  <button className="p-2 text-gray-500 hover:text-gray-700"><Pencil size={18} /></button>
                </div>
                <div className="flex items-center gap-2">
                  <select className="text-sm text-gray-600 bg-transparent outline-none">
                    <option>Lite</option>
                    <option>Ultra</option>
                  </select>
                  <button
                    onClick={handleGenerate}
                    disabled={isGenerating || !prompt.trim()}
                    className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-medium disabled:opacity-50"
                  >
                    {isGenerating ? 'Designing...' : 'Generate'}
                  </button>
                </div>
              </div>
            </div>
          </main>

          {/* Community */}
          <section className="px-6 pb-12">
            <div className="bg-white/10 backdrop-blur rounded-3xl p-6">
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-sm font-medium tracking-wider">[COMMUNITY PROJECTS]</h2>
                <button className="text-xs bg-white/20 px-3 py-1 rounded-full">SEE MORE</button>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {communityProjects.map((p) => (
                  <div
                    key={p.id}
                    className="bg-white rounded-xl overflow-hidden cursor-pointer hover:scale-105 transition-transform"
                    onClick={() => setCurrentProject(p)}
                  >
                    <img src={p.image} alt={p.title} className="w-full h-40 object-cover" />
                    <div className="p-3 text-gray-800">
                      <h3 className="font-medium text-sm truncate">{p.title}</h3>
                      <div className="flex justify-between text-xs text-gray-500 mt-1">
                        <span>{p.parts} PARTS</span>
                        <span>{p.date}</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </>
      ) : (
        <div className="min-h-screen bg-gray-900 text-white p-6">
          <button onClick={() => setCurrentProject(null)} className="mb-4 text-blue-400 hover:underline">← Back</button>
          <h1 className="text-3xl font-bold mb-2">{currentProject.title}</h1>
          <p className="text-gray-400 mb-6">{currentProject.description}</p>

          <div className="flex gap-4 border-b border-gray-700 mb-6">
            {(['info', 'bom', 'wiring', 'mech', 'instructions'] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`pb-2 px-4 capitalize ${activeTab === tab ? 'border-b-2 border-blue-500 text-blue-400' : 'text-gray-400'}`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="bg-gray-800 rounded-xl p-6">
            {activeTab === 'info' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Project Overview</h2>
                <p>{currentProject.description}</p>
                <p className="mt-4 text-sm text-gray-400">Parts: {currentProject.parts} | Created: {currentProject.date} | By: {currentProject.author}</p>
              </div>
            )}
            {activeTab === 'bom' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Bill of Materials</h2>
                <table className="w-full text-left">
                  <thead>
                    <tr className="border-b border-gray-700">
                      <th className="pb-2">Part</th>
                      <th className="pb-2">Qty</th>
                      <th className="pb-2">Est. Price</th>
                      <th className="pb-2">Description</th>
                    </tr>
                  </thead>
                  <tbody>
                    {currentProject.bom.map((item, i) => (
                      <tr key={i} className="border-b border-gray-700">
                        <td className="py-2">{item.name}</td>
                        <td className="py-2">{item.qty}</td>
                        <td className="py-2">${item.price}</td>
                        <td className="py-2 text-gray-400">{item.desc}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-4 font-medium">Total Est: ${currentProject.bom.reduce((sum, i) => sum + i.price * i.qty, 0)}</p>
              </div>
            )}
            {activeTab === 'wiring' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Wiring Diagram</h2>
                <p className="whitespace-pre-line">{currentProject.wiring}</p>
                <div className="mt-6 p-4 bg-gray-700 rounded text-center text-gray-400">
                  [Interactive Wiring Diagram Placeholder - Integrate SVG or React Flow here]
                </div>
              </div>
            )}
            {activeTab === 'mech' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Mechanical / CAD</h2>
                <p>3D printable enclosure and mounts generated based on the design.</p>
                <div className="mt-6 p-4 bg-gray-700 rounded text-center text-gray-400">
                  [CAD Viewer Placeholder - Integrate Three.js or download STL links]
                </div>
                <button className="mt-4 bg-blue-600 px-4 py-2 rounded">Download STL</button>
              </div>
            )}
            {activeTab === 'instructions' && (
              <div>
                <h2 className="text-xl font-semibold mb-4">Assembly Instructions</h2>
                <ol className="list-decimal list-inside space-y-2">
                  {currentProject.instructions.map((step, i) => (
                    <li key={i}>{step}</li>
                  ))}
                </ol>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
