import { Event } from '@/types';

export const mockEvents: Event[] = [
    // ==================== DAY 1 EVENTS ====================
    {
        id: 'eagle-down',
        name: 'Eagle Down',
        tagline: 'Drone-Assisted Rocket & Payload Protection Challenge',
        category: 'technical',
        description: 'Teams design and build rockets with sophisticated payload protection systems to safely descend a raw egg from 200 feet using drone-assisted deployment, while measuring and transmitting real-time G-force data.',
        objectives: [
            'Design rockets capable of protecting fragile payloads during high-altitude drops',
            'Integrate embedded systems with wireless G-force data transmission',
            'Demonstrate excellence in engineering design and cost optimization',
            'Apply theoretical knowledge to real-world aerospace scenarios'
        ],
        eligibility: [
            'Open to all undergraduate and postgraduate students across India',
            'Valid student ID required for all team members',
            'Team size: 3-5 members'
        ],
        day: 1,
        date: '2025-02-14',
        startTime: '11:00',
        endTime: '17:00',
        venue: 'Football Court',
        fee: 1000,
        teamSize: { min: 3, max: 5 },
        rules: [
            'Rocket Height: 100 cm (±0.5 cm tolerance)',
            'Rocket Outer Diameter: 15 cm (main fuselage)',
            'Total Weight Limit: 1.2 kg (including payload and electronics)',
            'Payload: 1 raw egg (provided by organizers)',
            'Launch Height: Drone-assisted drop from 200 ft (±10 ft)',
            'Landing Zone: 500 cm × 500 cm square area',
            'G-Sensor: MPU6050 or equivalent, ≥5 Hz transmission rate',
            'Wireless Protocol: ESP32 (Wi-Fi) or Arduino + LoRa SX1278',
            'Battery: Rechargeable LiPo 3.7V (1000mAh or higher)',
            'Materials Allowed: PLA, ABS, cardboard, foam, carbon fiber, 3D-printed plastic, balsa wood',
            'Prohibited: Metal projectiles, explosives, flammable/compressed gases, pyrotechnics',
            'Budget Cap: ₹7,000 per team (materials only; excludes transport)'
        ],
        rounds: [
            { name: 'Pre-Event Preparation', description: 'Team registration, cost report submission (5 days before), design approval' },
            { name: 'Team Check-In & Safety Briefing', description: 'Report 2 hours before launch, IDs collected, safety protocols' },
            { name: 'Payload Distribution', description: 'Raw eggs distributed, final weighing, G-sensor demonstration' },
            { name: 'Drone Launch Sequence', description: 'Rocket latches to drone, ascends to 200 ft, descent with G-force transmission' },
            { name: 'Landing & Scoring', description: 'Dart target scoring, egg integrity check, data analysis' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹30,000' },
            { position: 'Second Prize', reward: '₹20,000' },
            { position: 'Third Prize', reward: '₹10,000' },
            { position: 'Best Engineering Design', reward: '₹3,000' },
            { position: 'Best G-Force Optimization', reward: '₹2,000' }
        ],
        judgingCriteria: [
            { criterion: 'Structural Integrity', description: 'Rocket body and payload intact with minimal damage', weightage: '25%' },
            { criterion: 'Landing Accuracy', description: 'Based on dart zone score (bullseye to outer ring)', weightage: '25%' },
            { criterion: 'G-Force Resistance', description: 'Lower G-forces and successful egg protection', weightage: '25%' },
            { criterion: 'Budget Optimization', description: 'Efficient use of materials within ₹7,000 limit', weightage: '15%' },
            { criterion: 'Engineering Design', description: 'Creative design, stable mechanics, descent logic', weightage: '10%' }
        ],
        disqualificationRules: [
            'Exceeding 1.2 kg total weight',
            'Faulty or non-compliant setups',
            'Mobile phone usage within 10m of launch/landing zones',
            'Pre-insertion or dummy substitution of payload',
            'G-sensor fake logs or <5 Hz transmission'
        ],
        safetyNotes: [
            'Closed-toe shoes and safety gear required',
            'No entry without valid student ID',
            'No hazardous materials allowed'
        ],
        requirements: [
            'Cost Report (PDF, max 3 pages) with itemized components and bills - submit 5 days prior',
            'G-sensor setup with wireless transmission capability',
            'Signed declaration confirming exclusion of transport/personal expenses'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Event Head' }],
        registrationOpen: true,
        maxParticipants: 100,
        currentParticipants: 0
    },
    {
        id: 'red-horizon',
        name: 'Red Horizon',
        tagline: 'Surviving Mars Simulation - Space Habitat & Conceptual Design',
        category: 'technical',
        description: 'A unique "Gamified Engineering" challenge where participants act as lead architects for a futuristic off-world settlement using Surviving Mars simulation environment.',
        objectives: [
            'Simulation: Manage real-time life support variables (Oxygen generation vs. Consumption)',
            'Systems Thinking: Design intricate piping and power networks with functional redundancy',
            'Crisis Management: Build fail-safes for dust storms and cold waves',
            'Rapid Prototyping: Visualize complex industrial designs in high-fidelity 3D',
            'Software Adaptability: Master unfamiliar software under time constraints'
        ],
        eligibility: [
            'Open to all school and undergraduate students',
            'Engineering / Science / Management / Design streams',
            'Team Size: 2-3 members',
            'Max Teams: 20'
        ],
        day: 1,
        date: '2025-02-14',
        startTime: '10:00',
        endTime: '16:00',
        venue: 'Computer Lab',
        fee: 300,
        teamSize: { min: 2, max: 3 },
        rules: [
            'Mode: Creative Mode (Focus on rapid prototyping and design logic)',
            'Initial Briefing: 5-minute technical video walkthrough at start',
            'Game revealed 24 hours prior for basic familiarity',
            'All design strategy happens on-site',
            'Teams must submit finalized save file before session end',
            'Audio Mission Log: 3-5 minute recording explaining design choices'
        ],
        rounds: [
            { name: 'Briefing', description: '5-minute technical video walkthrough of essential controls' },
            { name: 'Research Phase', description: 'Game logic research conducted during event' },
            { name: 'Design Sprint', description: '6-hour intensive design and build session' },
            { name: 'Submission', description: 'Colony blueprint save file + Audio mission log' }
        ],
        prizes: [
            { position: 'Mission Commander (1st)', reward: '₹3,000' },
            { position: 'Chief Engineer (2nd)', reward: '₹2,000' },
            { position: 'Innovation Award', reward: '₹1,000' }
        ],
        judgingCriteria: [
            { criterion: 'System Logic', description: 'Engineering of power/water grids, redundancy, resource isolation', weightage: '30%' },
            { criterion: 'Game Logic', description: 'Mastery of game mechanics, drone management, resource routing', weightage: '20%' },
            { criterion: 'Architectural Design', description: 'Aesthetic appeal, spatial efficiency, logical zoning', weightage: '20%' },
            { criterion: 'Habitability', description: 'Living environment design, psychological comfort for colonists', weightage: '20%' },
            { criterion: 'Audio Clarity', description: 'Effectiveness and technical depth of verbal explanation', weightage: '10%' }
        ],
        requirements: [
            'Judging: Closed-door session after participants leave',
            'Judges load save files and listen to audio logs',
            'Mission Goals: Urban Expansion (500+ colonists), Industrial Operations, or Scientific Advancement'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Event Head' }],
        registrationOpen: true,
        maxParticipants: 60,
        currentParticipants: 0
    },
    {
        id: 'ignithron',
        name: 'Ignithron',
        tagline: '24-Hour Space Technology Innovation Hackathon',
        category: 'technical',
        description: 'A premier 24-hour hackathon challenging innovators to design solutions in space technology, astronomy, and science communication with functional prototypes.',
        objectives: [
            'Build functional prototypes (software, hardware, or hybrid)',
            'Encourage innovation in space technology and astronomy domains',
            'Develop rapid prototyping and collaborative skills',
            'Provide platform for cross-disciplinary teamwork'
        ],
        eligibility: [
            'Open to all undergraduate and postgraduate students',
            'Team Size: 3-4 members',
            'Max Teams: 15-25'
        ],
        day: 1,
        date: '2025-02-14',
        startTime: '00:00',
        endTime: '24:00',
        venue: 'Main Auditorium / Lab Complex',
        fee: 1000,
        teamSize: { min: 3, max: 4 },
        rules: [
            'All submissions must be original works created during hackathon',
            'Pre-developed code or existing projects strictly prohibited',
            'Proper attribution of open-source libraries mandatory',
            'Cross-team collaboration not permitted',
            'Final presentation: Maximum 10 slides',
            'All code, documentation must be submitted before 18:00 hrs'
        ],
        rounds: [
            { name: 'Level 1: Ideation', description: '0-3 hrs: Brainstorming, problem framing, initial pitch' },
            { name: 'Level 2A: Core Development', description: '3-12 hrs: Technology setup, core module development' },
            { name: 'Mid-Point Checkpoint', description: '12-13 hrs: Mentor review, feedback, strategy refinement' },
            { name: 'Level 2B: Refinement', description: '13-18 hrs: Bug fixes, integration, documentation' },
            { name: 'Level 3: Final Presentation', description: '18-24 hrs: Team presentations, judging, winner announcement' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹15,000' },
            { position: 'Second Prize', reward: '₹10,000' },
            { position: 'Third Prize', reward: '₹5,000' },
            { position: 'Best Innovation Award', reward: '₹5,000' }
        ],
        judgingCriteria: [
            { criterion: 'Innovation & Originality', description: 'Novelty, creativity, differentiation from existing solutions', weightage: '25%' },
            { criterion: 'Technical Execution', description: 'Code quality, functionality, error handling, documentation', weightage: '25%' },
            { criterion: 'Relevance to Theme', description: 'Alignment with space tech/astronomy challenge', weightage: '20%' },
            { criterion: 'Feasibility & Impact', description: 'Real-world applicability, scalability, sustainability', weightage: '15%' },
            { criterion: 'Presentation', description: 'Clarity, professionalism, Q&A responses', weightage: '15%' }
        ],
        safetyNotes: [
            'Food provided: Breakfast ×1, Lunch ×2, Dinner ×1, Snacks ×2, Midnight Snacks',
            '24-hour technical support available',
            'First aid and medical support on standby'
        ],
        requirements: [
            'Laptops with sufficient processing power',
            'Valid university ID cards',
            '50 Problem Statements across 6 domains provided'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Technical Lead' }],
        registrationOpen: true,
        maxParticipants: 100,
        currentParticipants: 0
    },
    {
        id: 'astrophotography',
        name: 'Astrophotography',
        tagline: 'Image and Video Capture Competition',
        category: 'technical',
        description: 'Capture celestial events and astronomical phenomena using different imaging setups. Promotes scientific curiosity, technical photography skills, and creative visual storytelling.',
        objectives: [
            'Observe, capture, and analyze night sky objects',
            'Develop mastery over imaging techniques (long exposure, stacking, noise reduction)',
            'Promote scientific awareness through visual documentation'
        ],
        eligibility: [
            'Open to all undergraduate and postgraduate students',
            'Individual or 2-member teams',
            '4 categories available'
        ],
        day: 1,
        date: '2025-02-14',
        startTime: '20:00',
        endTime: '23:00',
        venue: 'Open Ground: Canopy',
        fee: 200,
        teamSize: { min: 1, max: 2 },
        rules: [
            'LumenCapture (Phone): Max 30s exposure, ISO ≤3200, Min 12MP, no third-party apps',
            'VantaShot (DSLR): ISO 800-6400, f/1.4-f/5.6, up to 30s shutter, stacking allowed',
            'Nebulense (Telescope): 50-127mm aperture, 500-1500mm focal length, stacking software allowed',
            'Quantum Flow (Video): 15-60 seconds, min 720p, 24-60 fps, MP4/MOV format',
            'Submit RAW + Final versions for DSLR and Telescope categories',
            'Presentation: Max 10 slides explaining capture process'
        ],
        rounds: [
            { name: 'Theme Selection', description: 'Choose targets (stars, planets, nebulae, Milky Way, lunar surface)' },
            { name: 'Capture Session', description: 'Night sky imaging with registered equipment' },
            { name: 'Processing', description: 'Color correction, noise reduction, stacking (category-dependent)' },
            { name: 'Submission & Presentation', description: 'Files + 10-slide PPT explaining process' }
        ],
        prizes: [
            { position: 'LumenCapture (Best Phone)', reward: '₹2,000' },
            { position: 'VantaShot (Best DSLR)', reward: '₹2,000' },
            { position: 'Nebulense (Best Telescope)', reward: '₹2,000' },
            { position: 'Quantum Flow (Best Video)', reward: '₹2,000' }
        ],
        judgingCriteria: [
            { criterion: 'Technical Accuracy', description: 'Exposure, stability, compliance with specs', weightage: '40%' },
            { criterion: 'Creativity & Relevance', description: 'Composition, framing, scientific relevance', weightage: '35%' },
            { criterion: 'Presentation & Effort', description: 'Process explanation, originality, persistence', weightage: '25%' }
        ],
        disqualificationRules: [
            'Plagiarism or AI-generated content',
            'Submissions not related to astronomy',
            'Missing mandatory submissions (RAW/Final files)'
        ],
        requirements: [
            'Submit .txt/.doc file with: Name, College, Category, Title, Equipment, Location, Date, Exposure details',
            'Filename format: Name_Category_Title (e.g., Aarav_Telescopic_OrionNebula)'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Event Head' }],
        registrationOpen: true,
        maxParticipants: 80,
        currentParticipants: 0
    },
    {
        id: 'cosmic-clash',
        name: 'Cosmic Clash',
        tagline: 'Defying Gravity with Logic - Space Debate Competition',
        category: 'cultural',
        description: 'Academic competition focused on critical thinking and structured arguments on modern space-related issues including colonization, AI in exploration, and space ethics.',
        objectives: [
            'Strengthen communication and analytical abilities',
            'Encourage informed discussions on global space challenges',
            'Enhance teamwork and reasoning skills'
        ],
        eligibility: [
            'UG & PG students',
            'Team size: 2-3 members',
            'Max 20 teams (40 participants)'
        ],
        day: 1,
        date: '2025-02-14',
        startTime: '13:00',
        endTime: '16:00',
        venue: 'Classroom (MBA Block)',
        fee: 150,
        teamSize: { min: 2, max: 3 },
        rules: [
            'Topic announced → 10 min prep → 5 min speaking',
            'No digital devices allowed',
            'Points for content, style, and strategy',
            'Obscene or politically sensitive content prohibited'
        ],
        rounds: [
            { name: 'Round 1: Preliminary', description: 'Topic announced, 10 min prep, 5 min speaking, Top 6 selected' },
            { name: 'Round 2: Final Debate', description: 'Head-to-head with opening, rebuttal, and conclusion' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹2,000' },
            { position: 'Second Prize', reward: '₹1,500' },
            { position: 'Third Prize', reward: '₹1,000' }
        ],
        judgingCriteria: [
            { criterion: 'Logic', description: 'Unique idea, engaging approach', weightage: '25%' },
            { criterion: 'Relevance to Theme', description: 'Connection with space concept', weightage: '20%' },
            { criterion: 'Communication', description: 'Sound balance, delivery', weightage: '20%' },
            { criterion: 'Counters', description: 'Flow, pacing, listener interest', weightage: '25%' },
            { criterion: 'Structure & Coherence', description: 'Logical sequence, conclusion', weightage: '10%' }
        ],
        requirements: [
            'Themes: Mars vs Moon, Space Debris Responsibility, Gene Editing Astronauts, Private vs Government Space, Asteroid Mining Rights, Space Tourism Ethics'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Cultural Head' }],
        registrationOpen: true,
        maxParticipants: 60,
        currentParticipants: 0
    },

    // ==================== DAY 2 EVENTS ====================
    {
        id: 'lightspeed-trials',
        name: 'Light-Speed Trials',
        tagline: 'Tactical FPV & LOS Drone Infiltration League',
        category: 'technical',
        description: 'High-octane "Digital Infiltration" simulation transforming drone race into tactical operation: Reconnaissance (Speed), Evasion (Agility), and Exfiltration (Precision).',
        objectives: [
            'Apply Aerodynamics and Propulsion principles competitively',
            'Demonstrate Wireless Signal Management in high-interference zones',
            'Foster Strategic Mission Planning with battery/thrust optimization',
            'Simulate High-Stakes Operator Environments'
        ],
        eligibility: [
            'Open to all undergraduate students',
            'Team Size: 1-3 Members (1 Pilot + 1-2 Technical Crew)',
            'Max Entries: 30 Teams',
            'BYOD (Custom-built or professional racing drones)'
        ],
        day: 2,
        date: '2025-02-15',
        startTime: '10:00',
        endTime: '16:00',
        venue: 'University Lawn / Football Ground',
        fee: 500,
        teamSize: { min: 1, max: 3 },
        rules: [
            'Frame Size: Maximum 250mm diagonal motor-to-motor',
            'Propeller Size: Maximum 5 inches',
            'All-Up-Weight: Maximum 800g including battery',
            'Battery: Maximum 6S LiPo (25.2V fully charged)',
            'Video: 5.8GHz Analog or Digital (HDZero/DJI/Walksnail)',
            'VTX Power: 25mW indoor, 200mW outdoor',
            'Arm/Disarm Switch: Physical switch MANDATORY',
            'Fail-Safe: Must disarm and drop on signal loss'
        ],
        rounds: [
            { name: 'Pre-Mission Check', description: '45 mins - Fail-safe drop test, VTX verification, frame check' },
            { name: 'Mission Briefing & Track Walk', description: '15 mins - Pilots memorize gate sequences' },
            { name: 'Phase 1: Qualifying', description: '90 mins - 3 sorties, fastest lap determines seeding' },
            { name: 'Phase 2: Tactical Brackets', description: '90 mins - Elite (Top 8) and Challenger (Next 8) brackets' },
            { name: 'Phase 3: Champions Showdown', description: '30 mins - Best-of-3 final duel' }
        ],
        prizes: [
            { position: 'Ace Pilot (Winner)', reward: '₹10,000' },
            { position: 'Tactical Expert (Runner Up)', reward: '₹6,000' },
            { position: 'Best Recovery (Survivor)', reward: '₹4,000' }
        ],
        judgingCriteria: [
            { criterion: 'Mission Velocity', description: 'Raw speed around circuit', weightage: 'Time-based' },
            { criterion: 'Precision Bonus', description: 'Clean pass through Precision Gate center', weightage: '-2 sec bonus' },
            { criterion: 'Collision Penalty', description: 'Touching gate or flag', weightage: '+2 sec penalty' },
            { criterion: 'Technical Viva', description: 'PID tuning, VTX tables knowledge', weightage: 'Tie-breaker' }
        ],
        disqualificationRules: [
            'Flying outside designated area',
            'Dangerous flying behavior',
            'Non-compliant drone specifications',
            'Failure to follow Race Director commands'
        ],
        safetyNotes: [
            'Pilot solely responsible for safe UAV operation',
            'Organizers NOT liable for drone damage or crashes',
            'Third-party damage is Pilot\'s responsibility',
            'Propeller guards recommended'
        ],
        requirements: [
            'Combat-Ready Drone passing all safety specs',
            'Operator Profile Sheet (Motor KV, ESC Amperage, FC Firmware)',
            'Course: 3 Sectors - Speed Gauntlet, Agility Complex, High-Stakes Finale'
        ],
        contacts: [{ name: 'Race Director', phone: 'To be announced', role: 'Technical Lead' }],
        registrationOpen: true,
        maxParticipants: 90,
        currentParticipants: 0
    },
    {
        id: 'terrain-tactix',
        name: 'Terrain Tactix',
        tagline: 'Rover Navigation & Sensor Data Collection Competition',
        category: 'technical',
        description: 'Design, build, and operate rovers equipped with environmental sensors to navigate challenging terrain while collecting real-time data, simulating planetary exploration.',
        objectives: [
            'Build functional rovers (40cm×20cm, max 4kg)',
            'Navigate multi-terrain obstacle course within time limit',
            'Collect accurate sensor data (IR, soil moisture, NPK, temp, humidity) ±5% tolerance',
            'Demonstrate wireless control and communication capabilities',
            'Provide detailed cost report with bills (≤₹10,000)'
        ],
        eligibility: [
            'Open to all UG and PG students',
            'Team Size: 3-5 members',
            'Max Teams: 20'
        ],
        day: 2,
        date: '2025-02-15',
        startTime: '10:00',
        endTime: '15:00',
        venue: 'Football Court',
        fee: 1000,
        teamSize: { min: 3, max: 5 },
        rules: [
            'Size: 40cm (L) × 20cm (W)',
            'Weight: Maximum 4 kg',
            'Wheels: 4-6 high-traction with durable treads',
            'Control: Bluetooth, RF, or Wi-Fi permitted',
            'Budget Cap: ₹10,000 with mandatory bills',
            'Sensors: IR, soil moisture, NPK, temperature, humidity',
            'Microcontroller: ESP32, Raspberry Pi, or Arduino',
            'Data Logging: microSD card (FAT16/FAT32)',
            'Ground Clearance: Minimum 3 cm',
            'Kill Switch: Emergency stop button MANDATORY'
        ],
        rounds: [
            { name: 'Registration & Verification', description: 'Documentation and cost report check' },
            { name: 'Technical Inspection', description: 'Sensor accuracy, specs compliance' },
            { name: 'Practice Session', description: '5-10 minutes optional rover testing' },
            { name: 'Competition Run', description: '10 minutes max to navigate and collect data' },
            { name: 'Data Extraction', description: 'SD card extracted under supervision within 5 min' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹40,000' },
            { position: 'Second Prize', reward: '₹30,000' },
            { position: 'Third Prize', reward: '₹20,000' },
            { position: 'Best Design Innovation', reward: '₹6,000' },
            { position: 'Most Accurate Sensor Data', reward: '₹4,000' }
        ],
        judgingCriteria: [
            { criterion: 'Terrain Navigation', description: 'Traversing all terrain zones', weightage: '40%' },
            { criterion: 'Sensor Data Accuracy', description: 'Data within ±5% tolerance', weightage: '30%' },
            { criterion: 'Structural Design', description: 'Strength, weight optimization, durability', weightage: '10%' },
            { criterion: 'Budget Optimization', description: 'Cost-effective design within ₹10,000', weightage: '10%' },
            { criterion: 'Control & Communication', description: 'Response time, signal stability', weightage: '10%' }
        ],
        disqualificationRules: [
            'Budget exceeds ₹10,000 or no audit submitted',
            'Weight exceeds 4 kg',
            'No kill switch / unsafe power system',
            'Phone use within 10m during run',
            'Late data submission (>5 min)'
        ],
        requirements: [
            'Terrain Zones: Rocky, Sand Patch, 15-25° Slope, Narrow Bridge (30cm), Gravel, Step Obstacle (5-8cm), Tight Turn, Boulder Field, Soft Soil',
            'Cost Report: 5 days prior with itemized list, bills, photos',
            'Wi-Fi: 2.4 GHz band (IEEE 802.11 b/g/n)'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Technical Lead' }],
        registrationOpen: true,
        maxParticipants: 100,
        currentParticipants: 0
    },
    {
        id: 'l-plus-ratio',
        name: 'L+Ratio',
        tagline: 'LLM for NLP Queries & Information Retrieval - 24hr Hackathon',
        category: 'technical',
        description: 'Build logic-processing engines using LLMs to solve real-world unstructured data problems (parsing policies, contracts, emails) with RAG implementation.',
        objectives: [
            'Encourage practical AI application in business logic',
            'Develop skills in handling unstructured text (PDFs, Contracts, Emails)',
            'Showcase Explainable AI capabilities'
        ],
        eligibility: [
            'Open to all UG and PG students',
            'Team Size: 2-4 members',
            'Max Teams: 20-30'
        ],
        day: 2,
        date: '2025-02-15',
        startTime: '00:00',
        endTime: '24:00',
        venue: 'Classroom',
        fee: 700,
        teamSize: { min: 2, max: 4 },
        rules: [
            'Solution must explain decisions by referencing exact clauses',
            'Hallucinated rules lead to disqualification',
            'Hard-coding answers without retrieval logic prohibited',
            'Output must be JSON format, consistent and interpretable',
            'All outputs: model-generated only, no external editing'
        ],
        rounds: [
            { name: 'Theme Announcement', description: 'Problem datasets released at start' },
            { name: 'Ideate & Plan', description: 'Brainstorm query parsing and clause retrieval' },
            { name: 'Code & Implement', description: 'Create script accepting plain English queries' },
            { name: 'Validate & Debug', description: 'Handle vague queries and edge cases' },
            { name: 'Submit', description: 'Final code + JSON output file' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹30,000' },
            { position: 'Second Prize', reward: '₹20,000' },
            { position: 'Third Prize', reward: '₹10,000' }
        ],
        judgingCriteria: [
            { criterion: 'Logic Accuracy', description: 'Correctness of decision (Approved/Rejected)', weightage: '25%' },
            { criterion: 'Retrieval Quality', description: 'Finding correct clause in document', weightage: '20%' },
            { criterion: 'Robustness', description: 'Handling vague or incomplete queries', weightage: '20%' },
            { criterion: 'Explainability', description: 'Clarity of justification/citation', weightage: '25%' },
            { criterion: 'Code Quality', description: 'Cleanliness and structure of JSON output', weightage: '10%' }
        ],
        requirements: [
            'Output: JSON file + Source code + Justification text + API endpoint',
            'Themes: Insurance Arbitrator, Legal Eagle, HR Compliance Bot, Auditor\'s Eye'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Technical Lead' }],
        registrationOpen: true,
        maxParticipants: 120,
        currentParticipants: 0
    },
    {
        id: 'mission-manthan',
        name: 'Mission Manthan',
        tagline: 'Space Mission Planning & Strategy Design Competition',
        category: 'technical',
        description: 'Professional-level space mission design challenge simulating real-world international aerospace collaboration with ISRO, NASA, and ESA practices.',
        objectives: [
            'Train students in real-world space mission planning',
            'Promote critical thinking and multi-agency collaboration',
            'Provide exposure to professional aerospace documentation',
            'Develop leadership and rapid problem-solving abilities'
        ],
        eligibility: [
            'Open to all undergraduate students',
            'Engineering / Science / Management / Design',
            'Team Size: 4 members',
            'Max Teams: 20'
        ],
        day: 2,
        date: '2025-02-15',
        startTime: '10:00',
        endTime: '13:00',
        venue: 'Seminar Hall',
        fee: 300,
        teamSize: { min: 4, max: 4 },
        rules: [
            'No pre-prepared PPTs or templates allowed',
            'AI assistance allowed but must be declared in reference slide',
            'All content must be original and created within event duration',
            'Plagiarism or template-reuse = disqualification',
            'Final submission only via official upload link'
        ],
        rounds: [
            { name: 'Opening & Instructions', description: '10 mins' },
            { name: 'Problem Statement Release', description: '5 mins - Tri-Agency Mission' },
            { name: 'Mission Planning & PPT Creation', description: '3 hours' },
            { name: 'Presentation & Q&A', description: '7 mins per team' },
            { name: 'Jury Deliberation', description: '15 mins + Prize Distribution' }
        ],
        prizes: [
            { position: 'Best Mission Concept', reward: '₹3,000' },
            { position: 'Most Innovative Design', reward: '₹3,000' },
            { position: 'Best Feasibility & Systems Thinking', reward: '₹3,000' }
        ],
        judgingCriteria: [
            { criterion: 'Feasibility & Systems Thinking', description: 'Mission viability, reasoning, risk management', weightage: '35%' },
            { criterion: 'Innovation & Creativity', description: 'Uniqueness, modern technology, human factors', weightage: '30%' },
            { criterion: 'Clarity & Defense', description: 'Data justification & Q&A ability', weightage: '20%' },
            { criterion: 'Presentation & Visuals', description: 'PPT quality & professional delivery', weightage: '15%' }
        ],
        requirements: [
            'PPT: 6-10 slides covering Mission Overview, Objectives, Architecture, Technical Justification, Resource Plan, Risk Matrix, Timeline, References',
            '10 Tri-Agency Problem Statements (ISRO × NASA × ESA): Lunar Gateway, Mars Rover, Earth Observation, Debris Mitigation, Lunar Habitation, Asteroid Mining, Venus Explorer, Solar Observatory, Lunar Resource Explorer, Communication Relay Network'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Technical Lead' }],
        registrationOpen: true,
        maxParticipants: 80,
        currentParticipants: 0
    },
    {
        id: 'cosmic-echo',
        name: 'Cosmic Echo',
        tagline: 'Audio Podcast Competition',
        category: 'cultural',
        description: 'National-level audio podcast competition where participants create original podcasts based on on-spot space-themed topics.',
        objectives: [
            'Encourage creative and scientific communication through audio',
            'Develop quick thinking, scripting, and content production skills',
            'Express ideas related to space and innovation'
        ],
        eligibility: [
            'Open to all UG and PG students across India',
            'Team Size: 1-2 members',
            'Max Teams: 20'
        ],
        day: 2,
        date: '2025-02-15',
        startTime: '13:00',
        endTime: '16:00',
        venue: 'Classroom',
        fee: 200,
        teamSize: { min: 1, max: 2 },
        rules: [
            'Podcast duration: 5-8 minutes',
            'Format: Audio file (.mp3)',
            'Theme revealed at start - no prior access',
            'Background music allowed but must not overpower voice',
            'Obscene or politically sensitive content prohibited'
        ],
        rounds: [
            { name: 'Theme Announcement', description: 'Topics revealed at competition start' },
            { name: 'Ideate & Plan', description: 'Decide direction, tone, style (story, interview, documentary)' },
            { name: 'Script & Record', description: 'Create script and record clear audio' },
            { name: 'Edit & Finalize', description: 'Clean up recording, add minimal sound design' },
            { name: 'Submit', description: 'Export .mp3 with title and description' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹3,000' },
            { position: 'Second Prize', reward: '₹2,000' },
            { position: 'Third Prize', reward: '₹1,000' }
        ],
        judgingCriteria: [
            { criterion: 'Creativity & Originality', description: 'Unique idea, engaging approach', weightage: '25%' },
            { criterion: 'Relevance to Theme', description: 'Connection with space concept', weightage: '20%' },
            { criterion: 'Audio Quality & Clarity', description: 'Sound balance, editing, delivery', weightage: '20%' },
            { criterion: 'Storytelling & Engagement', description: 'Flow, pacing, listener interest', weightage: '25%' },
            { criterion: 'Structure & Coherence', description: 'Logical sequence, conclusion', weightage: '10%' }
        ],
        requirements: [
            'Themes: AI Astronauts, Gravity of Emotions, Listening to the Universe, Universe Speaks in Math, Unsung Heroes of Space, From Dust to Discovery',
            'Output: Audio file (5-8 min) + Title + Description (50-100 words) + Tagline'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Cultural Head' }],
        registrationOpen: true,
        maxParticipants: 40,
        currentParticipants: 0
    },
    {
        id: 'splastro',
        name: 'Splastro',
        tagline: 'Live Space Painting Competition',
        category: 'cultural',
        description: 'Live painting competition where artists create space-themed artwork within a 3-hour time limit.',
        eligibility: [
            'Open to all students',
            'Individual participation',
            'No prior formal art training required'
        ],
        day: 2,
        date: '2025-02-15',
        startTime: '10:00',
        endTime: '13:00',
        venue: 'Yoga Room',
        fee: 100,
        teamSize: { min: 1, max: 1 },
        rules: [
            'Theme: Space, astronomy, cosmic exploration',
            'Canvas and basic materials provided',
            'Participants may bring own brushes and materials',
            'Time limit strictly enforced',
            'Artwork must be completed within venue'
        ],
        rounds: [
            { name: 'Setup', description: 'Receive materials and prepare workspace' },
            { name: 'Painting Session', description: '3-hour live painting' },
            { name: 'Judging', description: 'Evaluation on creativity, technique, theme adherence' }
        ],
        prizes: [
            { position: 'First Prize', reward: 'To be announced' },
            { position: 'Second Prize', reward: 'To be announced' },
            { position: 'Third Prize', reward: 'To be announced' }
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Cultural Head' }],
        registrationOpen: true,
        maxParticipants: 40,
        currentParticipants: 0
    },

    // ==================== DAY 3 EVENTS ====================
    {
        id: 'safed-sagar',
        name: 'Operation: Safed Sagar',
        tagline: 'Tactical Payload Delivery & Ballistics Challenge',
        category: 'technical',
        description: 'High-fidelity defence simulation inspired by JPADS missions. Teams design mechanisms to air-drop payloads from moving drones, requiring ballistic trajectory calculations.',
        objectives: [
            'Execute Dynamic Payload Release (dropping while moving)',
            'Design vibration-dampened mechanical release system',
            'Navigate Tactical Corridor while managing shifting Center of Gravity',
            'Simulate constraints of last-mile military logistics'
        ],
        eligibility: [
            'Open to Engineering & Science students',
            'Team Size: 1-2 members (1 Pilot, 1 Engineer/Spotter)',
            'Max Teams: 20'
        ],
        day: 3,
        date: '2025-02-16',
        startTime: '10:00',
        endTime: '14:00',
        venue: 'Football Ground',
        fee: 300,
        teamSize: { min: 1, max: 2 },
        rules: [
            'BYOD or University Frame allowed',
            'Max Weight: 2.5kg (including battery and payload)',
            'Frame Size: Minimum 330mm diagonal',
            'Propeller Size: Maximum 10 inches',
            'Battery: Maximum 6S LiPo (25.2V)',
            'Release Type: Servo, Solenoid, or Mechanical Latch',
            'Mechanism must pass Shake Test (10 seconds)',
            'Hovering over target = Disqualification (must maintain >2 m/s)',
            'Drops below 15ft altitude are invalid'
        ],
        rounds: [
            { name: 'Tech Inspection (Static Test)', description: '45 mins - Shake Test, mechanism safety' },
            { name: 'Mission Briefing', description: '15 mins - Target coordinates, No-Fly zones' },
            { name: 'Sortie 1: Suppression Run', description: '90 mins - Dynamic drop while moving' },
            { name: 'Sortie 2: Precision Hover', description: '60 mins - High altitude drop (40ft)' },
            { name: 'Damage Assessment', description: '30 mins - Payload inspection, scoring' }
        ],
        prizes: [
            { position: 'Mission Commander (Winner)', reward: '₹5,000' },
            { position: 'Chief Engineer (Best Mechanism)', reward: '₹3,000' },
            { position: 'Sharpshooter (Best Accuracy)', reward: '₹2,000' }
        ],
        judgingCriteria: [
            { criterion: 'Mission Efficiency (Time)', description: 'Takeoff to successful drop - Faster = Better', weightage: '30%' },
            { criterion: 'Drop Accuracy', description: 'Distance from Bullseye during Moving Drop', weightage: '30%' },
            { criterion: 'Payload Durability', description: 'Sensitive Cargo survived landing?', weightage: '25%' },
            { criterion: 'Mechanism Reliability', description: 'Holding during shake test, releasing on command', weightage: '15%' }
        ],
        disqualificationRules: [
            'Hovering over target zone',
            'Drops below 15ft altitude',
            'Dangerous flying behavior',
            'Failure to follow Race Director commands'
        ],
        safetyNotes: [
            'Pilot solely responsible for UAV safe operation',
            'Organizers NOT liable for drone damage/crashes',
            'Third-party damage is Pilot\'s responsibility',
            'Not responsible for RF interference crashes'
        ],
        requirements: [
            'Drop Mechanism: Functional, reliable latch',
            'Mission Plan: Approach and release strategy',
            'Payload: Standard Ammo Box (cardboard + water balloon ~200g) provided'
        ],
        contacts: [{ name: 'Mission Director', phone: 'To be announced', role: 'Event Head' }],
        registrationOpen: true,
        maxParticipants: 40,
        currentParticipants: 0
    },
    {
        id: 'genai-gauntlet',
        name: 'GenAI Gauntlet',
        tagline: 'Real-Time Generative AI Image Challenge',
        category: 'technical',
        description: 'Real-time generative engineering competition where teams craft the most accurate AI-generated image based on dynamic on-the-spot prompts.',
        objectives: [
            'Strengthen prompt-engineering abilities',
            'Improve understanding of generative AI image models',
            'Promote creative and technical problem-solving under constraints',
            'Showcase applied AI skills'
        ],
        eligibility: [
            'Open to all UG and PG students',
            'Team Size: 2-4 members',
            'Max Teams: 20'
        ],
        day: 3,
        date: '2025-02-16',
        startTime: '10:00',
        endTime: '13:00',
        venue: 'Classroom',
        fee: 300,
        teamSize: { min: 2, max: 4 },
        rules: [
            'Each round: Fresh image description disclosed on-spot',
            'Use diffusion models, ControlNets, parameter tuning',
            'Submit model-generated image with NO external editing',
            'Must specify model, ControlNet (if used), and parameters',
            'Teams use own laptops and permitted APIs',
            'Limited API calls - compute usage must follow constraints'
        ],
        rounds: [
            { name: 'Round Announcement', description: 'Fresh image description revealed' },
            { name: 'Ideate & Plan', description: 'Interpret prompt, design workflow' },
            { name: 'Generate', description: 'Use diffusion models and ControlNets' },
            { name: 'Evaluate & Submit', description: 'Submit direct-from-model image' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹3,000' },
            { position: 'Second Prize', reward: '₹2,000' },
            { position: 'Third Prize', reward: '₹1,000' }
        ],
        judgingCriteria: [
            { criterion: 'Prompt Accuracy', description: 'How closely image matches description', weightage: '30%' },
            { criterion: 'Model Mastery', description: 'Effective use of diffusion models, ControlNets', weightage: '20%' },
            { criterion: 'Creativity', description: 'Innovative interpretation of prompt', weightage: '20%' },
            { criterion: 'Technical Execution', description: 'Parameter tuning, clarity, stability', weightage: '20%' },
            { criterion: 'Time Efficiency', description: 'High-quality results within limits', weightage: '10%' }
        ],
        requirements: [
            'Output: PNG/JPG image + text specifying model and parameters used',
            'Report 15 minutes before event starts'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Technical Lead' }],
        registrationOpen: true,
        maxParticipants: 80,
        currentParticipants: 0
    },
    {
        id: 'astra-iq',
        name: 'Astra IQ',
        tagline: 'Exploring the Universe Through Knowledge',
        category: 'technical',
        description: 'Competitive academic quiz on astronomy and space science promoting teamwork, analytical reasoning, and quick decision-making.',
        objectives: [
            'Promote interest in Astronomy, Astrophysics, and Space Science',
            'Apply theoretical knowledge through competitive engagement',
            'Encourage collaborative learning and team-based problem solving',
            'Introduce real-world space missions and technological advancements'
        ],
        eligibility: [
            'Open to all undergraduate students across disciplines',
            'Team Size: 2-3 members',
            'Max Teams: 30'
        ],
        day: 3,
        date: '2025-02-16',
        startTime: '13:00',
        endTime: '16:00',
        venue: 'Classroom (MBA Block)',
        fee: 100,
        teamSize: { min: 2, max: 3 },
        rules: [
            'No mobile phones or smartwatches during quiz',
            'Fair play - malpractice = disqualification',
            'Tie-breakers: Backup Round or sudden-death questions',
            'Quizmaster\'s decision is final'
        ],
        rounds: [
            { name: 'Round 1: Preliminary', description: '30 MCQs - 30 mins, Basic to Intermediate' },
            { name: 'Backup/Filter Round', description: 'Tie-breaker: 10 MCQs + 5 Short Answer - 12 mins' },
            { name: 'Round 2: Semifinal', description: '20 Short Answer + 5 Numerical - 45 mins' },
            { name: 'Round 3: Final', description: 'Rapid Fire + Visual Recognition - 45 mins' }
        ],
        prizes: [
            { position: '1st Place', reward: '₹2,000' },
            { position: '2nd Place', reward: '₹1,500' },
            { position: '3rd Place', reward: '₹1,000' }
        ],
        judgingCriteria: [
            { criterion: 'Conceptual Accuracy', description: 'Correctness of physics/astronomy concepts', weightage: 'High' },
            { criterion: 'Speed & Response Time', description: 'Rapid Fire and Buzzer prioritization', weightage: 'High' },
            { criterion: 'Analytical Reasoning', description: 'Solving numerical/logic space problems', weightage: 'Medium' },
            { criterion: 'Visual Identification', description: 'Celestial objects, spacecraft, star maps', weightage: 'Medium' }
        ],
        requirements: [
            'Topics: Constellation Mapping, Planetary Science, Stellar Evolution, Black Holes, Galaxies, Cosmology, ISRO/NASA/ESA Missions, Spacecraft Engineering, Satellites, Launch Vehicles'
        ],
        contacts: [{ name: 'Quizmaster', phone: 'To be announced', role: 'Event Head' }],
        registrationOpen: true,
        maxParticipants: 90,
        currentParticipants: 0
    },
    {
        id: 'spacewalk',
        name: 'SpaceWalk',
        tagline: 'Cosmic Costume & Performance Competition',
        category: 'cultural',
        description: 'Large-group cosmic costume and performance competition using innovative concepts alongside coordinated movements, props, and storytelling.',
        objectives: [
            'Foster creativity, artistic confidence, and teamwork',
            'Encourage sustainable and recycled costume making',
            'Celebrate diversity in celestial themes'
        ],
        eligibility: [
            'Open to all UG and PG students',
            'Team Size: 6-8 members',
            'Max Teams: 10'
        ],
        day: 3,
        date: '2025-02-16',
        startTime: '14:00',
        endTime: '16:00',
        venue: 'Auditorium',
        fee: 200,
        teamSize: { min: 6, max: 8 },
        rules: [
            'ONE base costume per team for entire event',
            'Simple, quick-attach accessories (DIY, recycled, capes, masks, glow sticks)',
            'Props: Lightweight LED strips, cardboard, light effects allowed',
            'No hazardous items',
            'Submit music track in mp3 format in advance'
        ],
        rounds: [
            { name: 'Round 1: Celestial Catwalk', description: '3-5 min - Space basics: stars, planets, aliens' },
            { name: 'Round 2: Galactic Storytelling', description: '6-8 min - Story from stars with props and narration' },
            { name: 'Round 3: Supernova Showdown', description: '3-5 min - Futuristic with glow, LED, impromptu question' }
        ],
        prizes: [
            { position: 'First Prize', reward: '₹5,000' },
            { position: 'Second Prize', reward: '₹3,000' },
            { position: 'Third Prize', reward: '₹2,000' }
        ],
        judgingCriteria: [
            { criterion: 'Costume Creativity', description: 'DIY/recycled elements, uniqueness', weightage: '25%' },
            { criterion: 'Theme Match', description: 'Relevance to assigned round', weightage: '20%' },
            { criterion: 'Team Coordination', description: 'Synchronized movement, transitions', weightage: '15%' },
            { criterion: 'Stage Presence', description: 'Confidence, audience engagement', weightage: '15%' },
            { criterion: 'Storytelling', description: 'Narrative clarity, emotional connection', weightage: '15%' },
            { criterion: 'Innovation', description: 'Props, accessories, futuristic effects', weightage: '10%' }
        ],
        requirements: [
            'Report 1 hour before for stage briefing',
            'Submit 1-2 line team concept for announcement'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Cultural Head' }],
        registrationOpen: true,
        maxParticipants: 80,
        currentParticipants: 0
    },
    {
        id: 'exhibition',
        name: 'ISRO Exhibition',
        tagline: 'Student Project Showcase',
        category: 'exhibition',
        description: 'Exhibition inviting young students from schools and junior colleges to showcase creativity with projects themed on ISRO\'s achievements and innovations.',
        objectives: [
            'Inspire and educate on India\'s space achievements',
            'Showcase creative representations of ISRO missions',
            'Foster scientific curiosity among young students'
        ],
        eligibility: [
            'Open to students under age 18, enrolled in school or junior college',
            'Solo or team (max 5 members) participation',
            'Valid school/college ID required'
        ],
        day: 3,
        date: '2025-02-16',
        startTime: '09:00',
        endTime: '16:00',
        venue: 'Main Exhibition Hall',
        fee: 100,
        teamSize: { min: 1, max: 5 },
        rules: [
            'Projects: Mini replica or creative representation of ISRO mission/technology',
            'Formats: Working models, 3D displays, posters, scientific art, tech demos',
            'Projects prepared outside venue and brought for display',
            'Expenditure cap: ₹2,000 per project',
            'Clear poster with project flow, title, team names required',
            'No hazardous materials, open flames, or chemicals',
            'Electrical components: battery-powered or safe for indoor display',
            'Arrive 30 minutes before for setup',
            'Prepare 3-5 minute explanation'
        ],
        rounds: [
            { name: 'Setup', description: 'Teams set up exhibits in allocated spaces' },
            { name: 'Exhibition', description: 'Open display for visitors and judges' },
            { name: 'Judging', description: 'Experts evaluate projects' },
            { name: 'Awards', description: 'Winners announced, mementos distributed' }
        ],
        prizes: [
            { position: '1st Prize', reward: 'Trophy' },
            { position: '2nd Prize', reward: 'Trophy' },
            { position: '3rd Prize', reward: 'Trophy' },
            { position: 'All Participants', reward: 'Mementos' }
        ],
        judgingCriteria: [
            { criterion: 'Creativity and Originality', description: 'Unique approach and innovative ideas', weightage: '25%' },
            { criterion: 'Scientific Knowledge', description: 'Depth of understanding demonstrated', weightage: '25%' },
            { criterion: 'Presentation Quality', description: 'Clarity of explanation and visual appeal', weightage: '25%' },
            { criterion: 'Theme Relevance', description: 'Connection to ISRO theme', weightage: '25%' }
        ],
        safetyNotes: [
            'First aid and security staff present on-site',
            'Teams responsible for safe conduct and setup',
            'Organizers reserve right to disqualify unsafe exhibits'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Exhibition Head' }],
        registrationOpen: true,
        maxParticipants: 100,
        currentParticipants: 0
    },

    // ==================== RECURRING EVENTS (All 3 Days) ====================
    {
        id: 'cosmic-dome',
        name: 'Cosmic Dome',
        tagline: 'Immersive Planetarium Experience',
        category: 'experience',
        description: 'Immersive mobile planetarium-style event with 360° projection dome screening curated astronomical films followed by interactive expert-led discussion.',
        objectives: [
            'Visual Comprehension: Grasp abstract astronomical concepts through 360° visualization',
            'Conceptual Clarity: Complex topics become easier to understand',
            'STEM Engagement: Increase interest in physics, astronomy, space science',
            'Accessibility: Non-science students can enjoy and learn'
        ],
        eligibility: [
            'Open to all visitors and participants',
            'Batch size: 30-40 per session',
            '4-5 batches total (120-200 participants)'
        ],
        day: [1, 2, 3],
        date: '2025-02-14 to 2025-02-16',
        startTime: '10:00',
        endTime: '18:00',
        venue: 'Small Lawn',
        fee: 200,
        teamSize: { min: 1, max: 1 },
        rules: [
            'Sessions: 30-40 minutes including Q&A',
            'Seating capacity: 30-40 per session',
            'First-come-first-served basis',
            'No photography during screening',
            'Maintain silence during films'
        ],
        rounds: [
            { name: 'Pre-Session Welcome', description: '5 mins - Safety briefing, seating' },
            { name: 'Film Screening', description: '20-30 mins - 360° projection with surround sound' },
            { name: 'Interactive Discussion', description: '10 mins - Q&A with subject expert' },
            { name: 'Wrap-up', description: '5 mins - Certificates, feedback collection' }
        ],
        prizes: [],
        requirements: [
            'Dome: 8-10 meters diameter',
            'Projection: 360° Full-Dome',
            'Audio: Surround Sound System',
            'Films: Solar System Tour, Galaxies, Black Holes, Space Missions, Cosmic Evolution'
        ],
        contacts: [{ name: 'Event Coordinator', phone: 'To be announced', role: 'Experience Manager' }],
        registrationOpen: true,
        maxParticipants: 600,
        currentParticipants: 0
    },
    {
        id: 'operation-starlight',
        name: 'Operation Starlight',
        tagline: 'Campus-Wide Treasure Hunt',
        category: 'gaming',
        description: 'Exciting campus-wide treasure hunt with space-themed clues and challenges through cryptic puzzles and physical challenges.',
        eligibility: [
            'Open to all participants',
            'Team Size: 2-4 members'
        ],
        day: [1, 2, 3],
        date: '2025-02-14 to 2025-02-16',
        startTime: '10:00',
        endTime: '18:00',
        venue: 'Entire Campus',
        fee: 150,
        teamSize: { min: 2, max: 4 },
        rules: [
            'Teams must stay together throughout hunt',
            'Clues must not be shared with other teams',
            'No running inside buildings',
            'No external help (internet, phone calls)',
            'Time limit applies per round'
        ],
        rounds: [
            { name: 'Registration', description: 'Teams register and receive starting clue packet' },
            { name: 'Hunt Phase', description: 'Navigate campus solving clues' },
            { name: 'Final Challenge', description: 'Top teams compete in final puzzle' }
        ],
        prizes: [
            { position: 'First Prize', reward: 'To be announced' },
            { position: 'Second Prize', reward: 'To be announced' },
            { position: 'Third Prize', reward: 'To be announced' }
        ],
        contacts: [{ name: 'Hunt Master', phone: 'To be announced', role: 'Event Head' }],
        registrationOpen: true,
        maxParticipants: 100,
        currentParticipants: 0
    }
];

export function getEventById(id: string): Event | undefined {
    return mockEvents.find(event => event.id === id);
}

export function getEventsByCategory(category: string): Event[] {
    if (category === 'all') return mockEvents;
    return mockEvents.filter(event => event.category === category);
}

export function getEventsByDay(day: 1 | 2 | 3): Event[] {
    return mockEvents.filter(event => {
        if (Array.isArray(event.day)) {
            return event.day.includes(day);
        }
        return event.day === day;
    });
}

export function getFeaturedEvents(): Event[] {
    return mockEvents.filter(e =>
        ['eagle-down', 'terrain-tactix', 'ignithron', 'l-plus-ratio'].includes(e.id)
    );
}

export function getAllCategories(): string[] {
    const categories = new Set(mockEvents.map(e => e.category));
    return ['all', ...Array.from(categories)];
}
