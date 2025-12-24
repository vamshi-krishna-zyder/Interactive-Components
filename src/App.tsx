import './App.css'
import NodeManager from './components/NodeManager';

const svgList = [
    { id: "1", src: "/MPO8-OM5-LC.svg"},
    { id: "2", src: "/MPO12-OM5-LC.svg"},
    { id: "3", src: "/MPO16-OM5-LC.svg"},
    { id: "4", src: "/MPO24-OM5-LC.svg"},
    { id: "5", src: "/MPO12-2x3CM-MPO8.svg"},
    { id: "6", src: "/MPO16-1x2CM-MPO8.svg"},
    { id: "7", src: "/MPO16-4x3CM-MPO12.svg"},
    { id: "8", src: "/MPO24-2x3CM-MPO16.svg"},
    { id: "9", src: "/LC-OM5-LC.svg"},
    { id: "10", src: "/MPO8-MPO8.svg"},
    { id: "11", src: "/MPO12-MPO12.svg"},
    { id: "12", src: "/MPO16-MPO16.svg"},
    { id: "13", src: "/MPO24-MPO24.svg"},
    { id: "14", src: "/LC-SPLICE-OM5-LC.svg"},
];

const mockAddApi = async(svg: { id: string; src: string }) => {
    console.log("API called for: ", svg.id);

    await new Promise((res) => setTimeout(res, 50));

    return { success: true };
}

function App() {


  return (
    <div style={{ padding: 40 }}>
      <h2>SVG Picker</h2>

      <NodeManager 
        svgList={svgList}
        maxLimit={12}
        onAddApi={mockAddApi}
      />
    </div>
  );
}

export default App
