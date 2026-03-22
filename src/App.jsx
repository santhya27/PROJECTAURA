import React, { useState } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './App.css';

function App() {
  const [currentStep, setCurrentStep] = useState(0);

  const [userData, setUserData] = useState({ 
    housing: 'Renter', 
    budget: 'Standard', 
    familyMembers: '', 
    language: 'English' 
  });
  
  const [elecData, setElecData] = useState({
    connectionType: 'Single-Phase', evCharging: '',
    appliances: {
      fans: { label: 'Fans (Count)', val: '', year: '2020-Present' },
      ledLights: { label: 'LED Lights (Count)', val: '', year: '2020-Present' },
      nonLedLights: { label: 'Non-LED Lights (Count)', val: '', year: '2020-Present' },
      ac: { label: 'Air Conditioner (Hours/day)', val: '', year: '2020-Present' },
      fridge: { label: 'Refrigerator (Hours/day)', val: '', year: '2020-Present' },
      tv: { label: 'Television (Hours/day)', val: '', year: '2020-Present' },
      washingMachine: { label: 'Washing Machine (Hours/day)', val: '', year: '2020-Present' },
      waterHeater: { label: 'Water Heater (Hours/day)', val: '', year: '2020-Present' }
    }
  });

  const [vehicles, setVehicles] = useState([
    { id: Date.now(), vehicle: 'Select', fuelType: 'Select', km: '', mileage: '', fuel: '0.00' }
  ]);

  const [waterData, setWaterData] = useState({ waterLiters: '', source: '-- Select Source --' });

  const nextStep = () => setCurrentStep(prev => prev + 1);
  const prevStep = () => setCurrentStep(prev => prev - 1);

  // --- THE LANDING PAGE ---
  const Step0Home = () => (
    <div className="hero-section">
      <h1 className="brand-title">AURA</h1>
      <p className="brand-tagline">Breaking the green divide: Inclusive energy decisions for every home.</p>

      <h2 className="hero-headline">Don't just track your carbon.<br/>Make smart decisions.</h2>
      <p className="hero-subtitle">
        Your Adaptive Usage & Resource Assistant, tailored exclusively to your budget, housing, and language.
      </p>
      
      <div className="feature-cards-container">
        <div className="feature-card float-1">
          <div className="icon-wrapper icon-fast">⚡</div>
          <div className="card-text">
            <h3>Fast & Effortless</h3>
            <p>Complete your assessment in under 3 minutes. No sign-ups, no hassle.</p>
          </div>
        </div>
        <div className="feature-card float-2">
          <div className="icon-wrapper icon-budget">💎</div>
          <div className="card-text">
            <h3>Budget-Aware Logic</h3>
            <p>AI-driven sustainability tips filtered specifically for what you can afford.</p>
          </div>
        </div>
        <div className="feature-card float-3">
          <div className="icon-wrapper icon-voice">🗣️</div>
          <div className="card-text">
            <h3>Multilingual Voice</h3>
            <p>Fully accessible. Listen to your action plan in Tamil, Hindi, or English.</p>
          </div>
        </div>
      </div>

      <button className="primary-btn hero-btn" onClick={nextStep}>
        Start My Assessment <span className="arrow">➔</span>
      </button>
    </div>
  );

  // --- CONTEXT PAGE ---
  const Step1Onboarding = () => (
    <div className="card">
      <h2>Let's Customize AURA for You</h2>
      <p style={{color: '#64748b', marginBottom: '30px', textAlign: 'center', fontSize: '1.05rem'}}>This helps us filter out expensive tips and calculate your per-person impact.</p>
      
      <label>Housing Type:</label>
      <select value={userData.housing} onChange={e => setUserData({...userData, housing: e.target.value})}>
        <option>Renter</option>
        <option>Homeowner</option>
      </select>

      <label>Budget Tier:</label>
      <select value={userData.budget} onChange={e => setUserData({...userData, budget: e.target.value})}>
        <option>Economy</option>
        <option>Standard</option>
        <option>Premium</option>
      </select>

      <label>Number of Family Members:</label>
      <input 
        type="number" 
        placeholder="e.g., 4" 
        value={userData.familyMembers} 
        onChange={e => setUserData({...userData, familyMembers: e.target.value})} 
      />

      <label>Preferred Voice Language:</label>
      <select value={userData.language} onChange={e => setUserData({...userData, language: e.target.value})}>
        <option>English</option>
        <option>Tamil</option>
        <option>Hindi</option>
      </select>
      
      <div className="button-group">
        <button className="secondary-btn" onClick={prevStep}>Back</button>
        <button className="primary-btn" onClick={nextStep}>Next: Electricity</button>
      </div>
    </div>
  );

  // --- ELECTRICITY PAGE ---
  const Step2Electricity = () => {
    const updateAppliance = (key, field, value) => {
      setElecData({
        ...elecData,
        appliances: {
          ...elecData.appliances,
          [key]: { ...elecData.appliances[key], [field]: value }
        }
      });
    };

    return (
      <div className="card" style={{ maxWidth: '100%' }}>
        <h2>Electricity Usage</h2>
        
        <div className="appliance-box" style={{ marginBottom: '25px' }}>
          <label>Connection Type</label>
          <select value={elecData.connectionType} onChange={e => setElecData({...elecData, connectionType: e.target.value})}>
            <option>Single-Phase</option>
            <option>Three-Phase</option>
          </select>
        </div>

        <div className="elec-grid">
          {Object.entries(elecData.appliances).map(([key, data]) => (
            <div key={key} className="appliance-box">
              <label>{data.label}</label>
              <div style={{ display: 'flex', gap: '10px' }}>
                <input 
                  type="number" 
                  placeholder={data.label.includes('Count') ? 'Count' : 'Hours'} 
                  value={data.val} 
                  onChange={e => updateAppliance(key, 'val', e.target.value)} 
                />
                <select value={data.year} onChange={e => updateAppliance(key, 'year', e.target.value)}>
                  <option>Pre-2010</option>
                  <option>2010-2019</option>
                  <option>2020-Present</option>
                </select>
              </div>
            </div>
          ))}
          <div className="appliance-box">
            <label>EV Charging (kWh/day)</label>
            <input type="number" placeholder="e.g., 10" value={elecData.evCharging} onChange={e => setElecData({...elecData, evCharging: e.target.value})} />
          </div>
        </div>

        <div className="button-group">
          <button className="secondary-btn" onClick={prevStep}>Back</button>
          <button className="primary-btn" onClick={nextStep}>Next: Fuel & Water</button>
        </div>
      </div>
    );
  };

  // --- FUEL & WATER PAGE ---
  const Step3Resources = () => {
    const addVehicleRow = () => setVehicles([...vehicles, { id: Date.now(), vehicle: 'Select', fuelType: 'Select', km: '', mileage: '', fuel: '0.00' }]);
    const removeVehicleRow = (id) => setVehicles(vehicles.filter(v => v.id !== id));
    
    const handleVehicleChange = (id, field, value) => {
      setVehicles(vehicles.map(v => {
        if (v.id === id) {
          const updatedV = { ...v, [field]: value };
          const kmVal = parseFloat(updatedV.km);
          const milVal = parseFloat(updatedV.mileage);
          updatedV.fuel = (kmVal > 0 && milVal > 0) ? (kmVal / milVal).toFixed(2) : '0.00';
          return updatedV;
        }
        return v;
      }));
    };

    const totalFuel = vehicles.reduce((sum, v) => sum + parseFloat(v.fuel || 0), 0).toFixed(2);

    return (
      <div className="card" style={{ maxWidth: '100%' }}>
        <h2>Fuel & Water Consumption</h2>
        <div className="fuel-table-container">
          <h3 style={{marginTop: 0, color: '#1e293b'}}>Fuel Consumption (Auto-Calculated)</h3>
          <div className="table-header">
            <div>Vehicle</div><div>Fuel Type</div><div>KM / day</div><div>Mileage</div><div>Fuel (L)</div><div>Action</div>
          </div>
          {vehicles.map((v) => (
            <div key={v.id} className="table-row">
              <select value={v.vehicle} onChange={(e) => handleVehicleChange(v.id, 'vehicle', e.target.value)}>
                <option>Select</option><option>Car</option><option>Bike</option>
              </select>
              <select value={v.fuelType} onChange={(e) => handleVehicleChange(v.id, 'fuelType', e.target.value)}>
                <option>Select</option><option>Petrol</option><option>Diesel</option><option>EV</option>
              </select>
              <input type="number" placeholder="KM/day" value={v.km} onChange={(e) => handleVehicleChange(v.id, 'km', e.target.value)} />
              <input type="number" placeholder="Mileage" value={v.mileage} onChange={(e) => handleVehicleChange(v.id, 'mileage', e.target.value)} />
              <div className="calculated-fuel">{v.fuel} L</div>
              <button className="remove-btn" onClick={() => removeVehicleRow(v.id)}>Remove</button>
            </div>
          ))}
          <div className="table-footer">
            <button className="add-btn" onClick={addVehicleRow}>+ Add Vehicle</button>
            <div className="total-fuel">Total Daily Fuel: <span>{totalFuel} L</span></div>
          </div>
        </div>

        <hr style={{ margin: '40px 0', borderTop: '2px dashed #e2e8f0' }} />

        <h3 style={{color: '#1e293b'}}>Water Usage</h3>
        <div className="elec-grid">
          <div className="appliance-box">
            <label>Daily Water Consumption (Liters/day):</label>
            <input type="number" placeholder="e.g., 500" value={waterData.waterLiters} onChange={e => setWaterData({...waterData, waterLiters: e.target.value})} />
          </div>
          <div className="appliance-box">
            <label>Water Source:</label>
            <select value={waterData.source} onChange={e => setWaterData({...waterData, source: e.target.value})}>
              <option>-- Select Source --</option>
              <option>Municipal Supply</option>
              <option>Borewell</option>
              <option>Private Supply</option>
            </select>
          </div>
        </div>

        <div className="button-group">
          <button className="secondary-btn" onClick={prevStep}>Back</button>
          <button className="primary-btn" onClick={nextStep}>Analyze Data</button>
        </div>
      </div>
    );
  };

  // --- DASHBOARD & PROGRESS PAGES ---
  const Step4Dashboard = () => (
    <div className="card">
      <h2>The AURA Dashboard</h2>
      <div className="dashboard-grid">
        <div className="dash-card score">
          <h3>Sustainability Score</h3><div className="gauge">78%</div><p>Good! Room for improvement.</p>
        </div>
        <div className="dash-card cost">
          <h3>Estimated Bills</h3><div className="big-text">₹ 140 <span style={{fontSize: '1.2rem', color: '#94a3b8'}}>/ day</span></div><p>Est. Monthly: ₹ 4,200</p>
        </div>
        <div className="dash-card carbon">
          <h3>Carbon Impact</h3><div className="big-text">12 kg <span style={{fontSize: '1.2rem', color: '#94a3b8'}}>CO₂</span></div><p>Needs 2 trees to offset.</p>
        </div>
      </div>
      <button className="audio-btn" onClick={() => alert(`Playing advice audio in ${userData.language}...`)}>
        ▶ Play Personalized Advice ({userData.language})
      </button>
      <div className="button-group">
        <button className="secondary-btn" onClick={prevStep}>Back</button>
        <button className="primary-btn" onClick={nextStep}>View My Progress</button>
      </div>
    </div>
  );

  const Step5Progress = () => {
    const data = [{ day: 'Mon', co2: 15 }, { day: 'Tue', co2: 13 }, { day: 'Wed', co2: 14 }, { day: 'Thu', co2: 10 }, { day: 'Fri', co2: 11 }];
    return (
      <div className="card">
        <h2>My Progress</h2>
        <div style={{ height: '350px', width: '100%', marginTop: '30px', marginBottom: '30px' }}>
          <ResponsiveContainer>
            <LineChart data={data} margin={{ top: 10, right: 30, left: 0, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
              <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{fill: '#64748b', fontWeight: 600}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fill: '#64748b', fontWeight: 600}} dx={-10} />
              <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 4px 15px rgba(0,0,0,0.1)' }} />
              <Legend verticalAlign="top" height={36}/>
              <Line type="monotone" dataKey="co2" name="Daily CO2 (kg)" stroke="#3b82f6" strokeWidth={4} dot={{ r: 6, fill: '#3b82f6', stroke: 'white', strokeWidth: 2 }} activeDot={{ r: 8 }} />
            </LineChart>
          </ResponsiveContainer>
        </div>
        <div className="button-group">
          <button className="secondary-btn" onClick={prevStep}>Back to Dashboard</button>
          <button className="primary-btn" onClick={() => setCurrentStep(0)}>Restart Assessment</button>
        </div>
      </div>
    );
  };

  // --- MAIN RENDERER ---
  return (
    <div className="app-container">
      {currentStep > 0 && (
        <header>
          <h1 style={{fontSize: '2rem', margin: '0 0 5px 0', color: '#065f46'}}>AURA</h1>
          <p>Adaptive Usage & Resource Assistant</p>
          <div className="progress-bar-container">
              <div className="progress-bar" style={{ width: `${(currentStep / 5) * 100}%` }}></div>
          </div>
        </header>
      )}

      <main>
        {currentStep === 0 && <Step0Home />}
        {currentStep === 1 && <Step1Onboarding />}
        {currentStep === 2 && <Step2Electricity />}
        {currentStep === 3 && <Step3Resources />}
        {currentStep === 4 && <Step4Dashboard />}
        {currentStep === 5 && <Step5Progress />}
      </main>
    </div>
  );
}

export default App;