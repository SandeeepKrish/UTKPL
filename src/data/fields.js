export const categories = [
  'Quick Disconnects','Valves','Filters','Control Linkages','Servo Savers','Promo Products',
  'Propellers','Cryogenics','Latches','Jet Pumps','Hose Assemblies','Hydraulic Accumulators',
  'Custom Fittings','Custom Manifolds',
]

// type: input | select | option ("Select your option" yes/no style)
export const fields = [
  { name: 'operatingPressure', label: 'Operating Pressure', type: 'input' },
  { name: 'endConnect', label: 'End Connect', type: 'select', options: ['Threaded','Flanged','Barbed','Weld','Push-to-connect'] },
  { name: 'endConnectSize', label: 'End Connect Size', type: 'select', options: ['-4','-6','-8','-10','-12','-16'] },
  { name: 'bodySizeDash', label: 'Body Size Dash', type: 'input' },
  { name: 'sealMaterial', label: 'Seal Material', type: 'select', options: ['Nitrile','Viton','EPDM','PTFE','Silicone'] },
  { name: 'baseMaterial', label: 'Base Material', type: 'select', options: ['Aluminium','Stainless Steel','Brass','Titanium','Carbon Steel'] },
  { name: 'sex', label: 'Sex', type: 'select', options: ['Male','Female'] },
  { name: 'endConnectAngle', label: 'End Connect Angle', type: 'input' },
  { name: 'dustcap', label: 'Dustcap', type: 'option' },
  { name: 'minTemp', label: 'Min Operating Temp', type: 'input' },
  { name: 'maxTemp', label: 'Max Operating Temp', type: 'input' },
  { name: 'colourKeying', label: 'Colour Keying', type: 'input' },
  { name: 'endConnectBulkhead', label: 'End Connect Bulkhead', type: 'select', options: ['Yes','No'] },
  { name: 'flanged', label: 'Flanged', type: 'option' },
  { name: 'flushFace', label: 'Flush Face', type: 'option' },
  { name: 'hexLength', label: 'Hex Length', type: 'select', options: ['Short','Standard','Long'] },
  { name: 'mechanicalKey', label: 'Mechanical Key', type: 'option' },
  { name: 'connectionStyle', label: 'Connection Style', type: 'select', options: ['Push-pull','Screw','Bayonet','Ball-lock'] },
  { name: 'valved', label: 'Valved', type: 'option' },
  { name: 'price', label: 'Price', type: 'input' },
]
