const mongoose = require('mongoose');
const dotenv = require('dotenv');
const path = require('path');
const Product = require('../models/Product');
const Enquiry = require('../models/Enquiry');
const Admin = require('../models/Admin');

// Load env vars
dotenv.config({ path: path.join(__dirname, '../../.env') });

const products = [
  {
    name: "AUTO GUN + JET Automatic Water Pump Controller",
    slug: "auto-gun-jet-automatic-water-pump-controller",
    description: "Advanced automatic water pump controller designed specifically for pressure pumps and high-pressure jet pumps. Automatically regulates pressure and protects against dry runs.",
    category: "Water Level Controllers",
    features: [
      "Pressure Regulator & Flow Sensor Integration",
      "Borewell Dry Run Protection",
      "Automatic Motor ON/OFF on Valve Operation",
      "Made in India Control System"
    ],
    specifications: {
      "Operating Voltage": "220V-240V AC",
      "Frequency": "50/60 Hz",
      "Maximum Current": "16 Amps",
      "Suitable For": "Jet Pumps & Pressure Pumps",
      "Inlet/Outlet Size": "1 inch"
    }
  },
  {
    name: "L10SS Single Phase Automatic Water Level Controller",
    slug: "l10ss-single-phase-automatic-water-level-controller",
    description: "Standard and highly reliable automatic water level controller for single-phase motors. Features automatic switching based on overhead tank high/low water levels.",
    category: "Water Level Controllers",
    features: [
      "Automatic Motor ON/OFF operation",
      "LED Water Level Indicators (Low, Medium, High)",
      "Water Overflow Prevention System",
      "Significant Electricity & Water Saving"
    ],
    specifications: {
      "Phase Type": "Single Phase",
      "Compatible Motors": "0.5 HP to 2.0 HP",
      "Sensor Probes": "SS 304 Food Grade Sensors",
      "Operating Voltage": "220V AC",
      "Warranty": "1 Year"
    }
  },
  {
    name: "L30SS Three Phase Automatic Water Level Controller",
    slug: "l30ss-three-phase-automatic-water-level-controller",
    description: "Heavy-duty automatic water level controller designed for three-phase pumps in commercial complexes, apartments, industries, and agricultural setups.",
    category: "Water Level Controllers",
    features: [
      "Three Phase Relay Operation",
      "Phase Failure & Phase Reversal Protection",
      "Borewell Dry Run Protection",
      "LED indicator for Phase Status & Tank Levels"
    ],
    specifications: {
      "Phase Type": "Three Phase",
      "Operating Voltage": "415V AC",
      "Contactor Capacity": "32 Amps",
      "Sensor Probes": "SS 304 Stainless Steel Probes",
      "Warranty": "1 Year"
    }
  },
  {
    name: "Wireless Water Level Controller",
    slug: "wireless-water-level-controller",
    description: "Eliminates the cost and hassle of long wiring from the overhead water tank to the motor. A clean wireless water level controller that communicates tank levels to the motor controller wirelessly.",
    category: "Wireless Automation",
    features: [
      "Zero Wiring Cost between Tank & Pump",
      "Long Range RF Wireless Communication",
      "LED Signal Quality and Power Indicators",
      "Solar Charging Compatibility for Transmitter"
    ],
    specifications: {
      "Carrier Frequency": "433 MHz",
      "Transmission Range": "Up to 1000 Meters",
      "Transmitter Power": "12V DC / Solar Panel Ready",
      "Receiver Power": "220V AC",
      "Enclosure Type": "IP65 Weatherproof Box"
    }
  },
  {
    name: "Wireless Transmitter – 500 Meter Range",
    slug: "wireless-transmitter-500-meter-range",
    description: "Standalone transmitter module designed to transmit water level sensor status up to 500 meters line-of-sight. Perfect for standard residential and apartment complexes.",
    category: "Wireless Automation",
    features: [
      "Ultra-Low Power Consumption Modes",
      "500m Transmission Range (Line of Sight)",
      "Compact, Easy-to-Install Design",
      "SS Sensor Probe Inputs"
    ],
    specifications: {
      "RF Range": "500 Meters",
      "Power Source": "12V DC Input",
      "Operating Temp": "-10°C to 60°C",
      "Frequency": "433 MHz",
      "Antenna": "Sleek whip antenna"
    }
  },
  {
    name: "Wireless Receiver – 500 Meter Range",
    slug: "wireless-receiver-500-meter-range",
    description: "Smart receiver module paired with the 500-meter transmitter. Automatically triggers relay outputs to control pump contactors or digital indicators.",
    category: "Wireless Automation",
    features: [
      "Fast RF Auto-Pairing System",
      "Heavy-duty Relay Output (NO/NC)",
      "LED Indicators for Link and Signal Quality",
      "Fail-Safe state on RF Signal Loss"
    ],
    specifications: {
      "RF Range": "500 Meters",
      "Input Voltage": "220V AC / 12V DC Option",
      "Relay Current Rating": "7 Amps",
      "Response Delay": "< 1 Second",
      "Mounting": "Wall Mount"
    }
  },
  {
    name: "Wireless Transmitter – 1000 Meter Range",
    slug: "wireless-transmitter-1000-meter-range",
    description: "Long-range transmitter module for large farmlands, multi-story apartments, or industrial parks. Transmits water level status up to 1000 meters.",
    category: "Wireless Automation",
    features: [
      "1000m Extended RF Range",
      "High Penetration Signal (penetrates multi-floor concrete)",
      "LED Status & Diagnostic Indicators",
      "Solar Panel battery charging support"
    ],
    specifications: {
      "RF Range": "1000 Meters (Open Field)",
      "Power Supply": "12V DC / Li-Ion Battery / Solar",
      "Antenna": "High Gain External Omni-directional",
      "Frequency": "868 MHz",
      "IP Rating": "IP65 Weatherproof"
    }
  },
  {
    name: "Wireless Receiver – 1000 Meter Range",
    slug: "wireless-receiver-1000-meter-range",
    description: "Pairing receiver for the 1000-meter transmitter, allowing remote pump operations over long distances with active RF status feedback.",
    category: "Wireless Automation",
    features: [
      "High-Sensitivity RF Receiver Module",
      "Dual Relay Outputs for Motor & Alarm Controls",
      "RF Link Status LED & Buzzer Alert",
      "Robust Industrial ABS Enclosure"
    ],
    specifications: {
      "RF Range": "1000 Meters",
      "Operating Voltage": "220V AC",
      "Relay Current Rating": "10 Amps",
      "Indicator Type": "Status LED and Audible Alarm"
    }
  },
  {
    name: "Borewell Dry Run Protection System",
    slug: "borewell-dry-run-protection-system",
    description: "Protects expensive submersible borewell pumps from burning due to dry running. Automatically cuts off power and retries after a configurable timer.",
    category: "Motor Protection",
    features: [
      "Current-Sensing Dry Run Detection",
      "Automatic Restart Timer (Retry Mode)",
      "Overload Protection integrated",
      "Eliminates the need for down-borewell sensors"
    ],
    specifications: {
      "Sensing Method": "AC Current Sensing (Ammeter-based)",
      "Reset Time Range": "10 - 180 Minutes (Adjustable)",
      "Suitable Motors": "0.5 HP to 15 HP",
      "Operating Voltage": "220V / 415V Dual Selectable",
      "Mounting": "DIN Rail or Panel Mount"
    }
  },
  {
    name: "Digital Water Level Indicator",
    slug: "digital-water-level-indicator",
    description: "Bright digital display panel showing precise water levels in percentage or multiple stages. Includes audible high/low alarm alerts.",
    category: "Water Level Indicators",
    features: [
      "Vivid Digital LED Panel Display",
      "Multi-stage Water Level Monitoring (25%, 50%, 75%, 100%)",
      "Audible Alarm for Low and Full Tank levels",
      "Sleek and aesthetic Wall-Mount Unit"
    ],
    specifications: {
      "Display Format": "Percentage & Level Bar Graph",
      "Sensor Channels": "5 Channels",
      "Power Rating": "5 Watts",
      "Supply Voltage": "220V AC",
      "Buzzer Decibel": "80 dB at 10cm"
    }
  },
  {
    name: "Single Phase Motor Protection Panel",
    slug: "single-phase-motor-protection-panel",
    description: "All-in-one control panel for single-phase motors, featuring voltage protection, overload protection, dry run cutoff, and capacitor start switches.",
    category: "Motor Protection",
    features: [
      "High & Low Voltage Cutoff Protection",
      "Built-in Digital Voltmeter & Ammeter",
      "Overload Protection via Thermal Relays",
      "Integrates with Water Level Controllers"
    ],
    specifications: {
      "Motor Capacity": "Up to 3 HP",
      "Voltage Range": "150V - 270V AC",
      "Enclosure": "Powder Coated Sheet Metal",
      "Warranty": "1 Year"
    }
  },
  {
    name: "Three Phase Motor Protection Panel",
    slug: "three-phase-motor-protection-panel",
    description: "Complete control and protection solution for three-phase pumps. Protects against phase failure, phase reversal, overload, and dry running.",
    category: "Motor Protection",
    features: [
      "Phase Failure Protection (Single Phasing)",
      "Phase Sequence (Reversal) Protection",
      "Digital Display for Phase Voltages and Current",
      "Includes connection ports for level float switches"
    ],
    specifications: {
      "Motor Capacity": "3 HP to 25 HP",
      "Operating Voltage": "415V AC",
      "Contactor Type": "L&T / Schneider Type Heavy Duty",
      "Warranty": "1 Year"
    }
  },
  {
    name: "Underground Sump Automation Controller",
    slug: "underground-sump-automation-controller",
    description: "Automatically manages water transfer from the underground sump to the overhead tank. Prevents pump starting if the sump water level is too low.",
    category: "Water Level Controllers",
    features: [
      "Dual Tank Level Check (Sump + OHT)",
      "Dry Run Cutoff (Sump Empty Detection)",
      "Auto ON when overhead is low & sump is full",
      "Corrosion-Free SS Probes"
    ],
    specifications: {
      "Inputs": "6 Probe Inputs (3 Sump, 3 OHT)",
      "Relay Output": "20 Amps",
      "Sensing Voltage": "5V DC (Safe/Shockproof)",
      "Supply Voltage": "220V AC"
    }
  },
  {
    name: "Apartment Water Automation System",
    slug: "apartment-water-automation-system",
    description: "Centralized automated water management solution for high-rise buildings and apartments. Manages multiple sumps, overhead tanks, and booster pumps automatically.",
    category: "Customized Solutions",
    features: [
      "Multi-Tank Multi-Sump Central Controller",
      "Automatic Solenoid Valve Control Routing",
      "Time-based Scheduled Filling",
      "Digital LCD Menu Interface"
    ],
    specifications: {
      "Supported Tanks": "Up to 8 Overhead Tanks",
      "Interface": "16x2 Backlit LCD with Keypad",
      "Processor": "Industrial 8-bit Microchip Controller",
      "Input Sensor": "Float Switch / SS Probe Inputs"
    }
  },
  {
    name: "Industrial Water Automation System",
    slug: "industrial-water-automation-system",
    description: "High-reliability water management controller for industries, factories, and cooling towers. Designed to operate in high EMI/noise environments.",
    category: "Customized Solutions",
    features: [
      "High EMI Shielding and Noise Filters",
      "Modbus RTU RS485 Communication ready",
      "4-20mA Analog Sensor Loop Compatibility",
      "PLC / SCADA Integration Ports"
    ],
    specifications: {
      "Processor": "32-bit ARM Cortex Processor",
      "Analog Inputs": "Two channels (4-20mA)",
      "Digital Outputs": "4 Relay Outputs (10A)",
      "Interface Port": "RS485 Modbus RTU"
    }
  },
  {
    name: "Agricultural Pump Automation Controller",
    slug: "agricultural-pump-automation-controller",
    description: "Heavy-duty irrigation controller for farmers. Automatically turns pump ON/OFF based on electricity availability, water level, and soil moisture sensor.",
    category: "Customized Solutions",
    features: [
      "Auto-Start on Power Return",
      "Phase & Voltage Safety Checks",
      "Dry Run Current cutoff protection",
      "IP54 Outdoor Rated Weatherproof Enclosure"
    ],
    specifications: {
      "Operating Voltage": "Three Phase 415V AC",
      "Auto-Start Delay": "Adjustable (15 - 300 Sec)",
      "Soil Sensor Interface": "Analog Soil Probe Support",
      "Warranty": "1 Year"
    }
  },
  {
    name: "Smart IoT Water Level Controller",
    slug: "smart-iot-water-level-controller",
    description: "IoT-enabled smart water level controller. Monitor real-time tank levels, control motors, and receive notifications directly on your smartphone via Mobile App.",
    category: "Smart IoT Controllers",
    features: [
      "WiFi Enabled Smart App Integration",
      "Real-Time Tank Level Display (0-100%)",
      "Push Notification & SMS Alerts",
      "Voice Controls (Google Assistant & Alexa compatible)"
    ],
    specifications: {
      "WiFi Standard": "802.11 b/g/n (2.4 GHz)",
      "App Support": "Android & iOS Apps",
      "Cloud Protocol": "AWS IoT / MQTT secure broker",
      "Input Voltage": "220V AC / 5V DC micro-USB"
    }
  },
  {
    name: "GSM Mobile Pump Controller",
    slug: "gsm-mobile-pump-controller",
    description: "Control your agricultural or residential water pump from anywhere in the world by sending a simple SMS or making a missed call. Includes voice feedback guide.",
    category: "Smart IoT Controllers",
    features: [
      "SMS & Call-based Pump ON/OFF Switch",
      "IVR Voice Guidance (Tamil, English, Hindi, Telugu)",
      "Electricity Status Alerts (SMS on power failure)",
      "Dry Run & Motor Fault notifications"
    ],
    specifications: {
      "GSM Network": "4G VoLTE SIM Slot (Unlocked)",
      "Antenna Connection": "High Gain External Magnetic Antenna",
      "Power Backup": "Internal Li-Po Battery for Power Fail SMS",
      "Operating Voltage": "12V DC / 220V AC"
    }
  },
  {
    name: "Float Switch Water Level Controller",
    slug: "float-switch-water-level-controller",
    description: "Simple, mechanical float switch solution for automatic water filling or emptying. High reliability, zero-maintenance design.",
    category: "Water Level Controllers",
    features: [
      "Dual Functionality (supports Filling & Emptying)",
      "Heavy Duty Neoprene Rubber Cable",
      "Non-toxic Polypropylene Float Body",
      "Rust-Proof and Hermetically Sealed"
    ],
    specifications: {
      "Cable Length": "3 Meters / 5 Meters options",
      "Microswitch Rating": "16 Amps at 250V AC",
      "Liquid Temperature": "Up to 55°C",
      "IP Rating": "IP68 Submersible"
    }
  },
  {
    name: "Customized Automation Solutions",
    slug: "customized-automation-solutions",
    description: "Custom water automation engineering for specific customer needs. Our engineering team designs custom control panels and systems in Coimbatore, Tamil Nadu.",
    category: "Customized Solutions",
    features: [
      "Custom PLC, SCADA, & HMI Programming",
      "Custom Control Panel Design & Assembly",
      "On-site installation and testing support",
      "Expert Engineering consultation"
    ],
    specifications: {
      "Design Method": "Tailored to client flow/control requirements",
      "Standards": "IS / IEC Standard Compliant",
      "Assembly Location": "Coimbatore Works, Tamil Nadu",
      "Support": "On-site and Remote Technical Support"
    }
  }
];

const seedDB = async () => {
  try {
    console.log('Seeder: Connecting to MongoDB...');
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/laksh_automations');
    console.log('Seeder: Connected to database.');

    // 1. Clear database
    console.log('Seeder: Clearing existing database records...');
    await Product.deleteMany({});
    await Enquiry.deleteMany({});
    await Admin.deleteMany({});
    console.log('Seeder: Database cleared.');

    // 2. Seed Admin
    console.log('Seeder: Creating default admin account...');
    const adminUser = 'admin';
    const adminPass = process.env.ADMIN_PASSWORD || 'admin@laksh2026';
    
    await Admin.create({
      username: adminUser,
      password: adminPass // hashes automatically due to pre-save hook
    });
    console.log(`Seeder: Admin user created successfully.`);
    console.log(`Username: ${adminUser}`);
    console.log(`Password: ${adminPass}`);

    // 3. Seed Products
    console.log('Seeder: Inserting 20 products...');
    await Product.insertMany(products);
    console.log('Seeder: 20 products inserted successfully!');

    console.log('Seeder: Database seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Seeder: Error seeding database:', error);
    process.exit(1);
  }
};

seedDB();
