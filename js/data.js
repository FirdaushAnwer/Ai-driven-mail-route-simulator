// Data Module - Network Data

window.DataModule = (function () {
    // --- HUBS (NSH - National Sorting Hubs / ICH - Intra Circle Hubs) ---
    const HUBS = [
        // --- METROS & NSH (Backbone) ---
        { id: 'DEL', name: 'Delhi NSH', lat: 28.6139, lon: 77.2090, type: 'NSH', state: 'Delhi', district: 'New Delhi', city: 'Delhi' },
        { id: 'BOM', name: 'Mumbai NSH', lat: 19.0760, lon: 72.8777, type: 'NSH', state: 'Maharashtra', district: 'Mumbai City', city: 'Mumbai' },
        { id: 'CCU', name: 'Kolkata NSH', lat: 22.5726, lon: 88.3639, type: 'NSH', state: 'West Bengal', district: 'Kolkata', city: 'Kolkata' },
        { id: 'MAA', name: 'Chennai NSH', lat: 13.0827, lon: 80.2707, type: 'NSH', state: 'Tamil Nadu', district: 'Chennai', city: 'Chennai' },
        { id: 'BLR', name: 'Bangalore NSH', lat: 12.9716, lon: 77.5946, type: 'NSH', state: 'Karnataka', district: 'Bangalore Urban', city: 'Bangalore' },
        { id: 'HYD', name: 'Hyderabad NSH', lat: 17.3850, lon: 78.4867, type: 'NSH', state: 'Telangana', district: 'Hyderabad', city: 'Hyderabad' },
        { id: 'AMD', name: 'Ahmedabad NSH', lat: 23.0225, lon: 72.5714, type: 'NSH', state: 'Gujarat', district: 'Ahmedabad', city: 'Ahmedabad' },
        { id: 'PUN', name: 'Pune NSH', lat: 18.5204, lon: 73.8567, type: 'NSH', state: 'Maharashtra', district: 'Pune', city: 'Pune' },
        { id: 'COK', name: 'Kochi NSH', lat: 9.9312, lon: 76.2673, type: 'NSH', state: 'Kerala', district: 'Ernakulam', city: 'Kochi' },
        { id: 'JAI', name: 'Jaipur NSH', lat: 26.9124, lon: 75.7873, type: 'NSH', state: 'Rajasthan', district: 'Jaipur', city: 'Jaipur' },
        { id: 'LKO', name: 'Lucknow NSH', lat: 26.8467, lon: 80.9461, type: 'NSH', state: 'Uttar Pradesh', district: 'Lucknow', city: 'Lucknow' },
        { id: 'PAT', name: 'Patna NSH', lat: 25.5941, lon: 85.1376, type: 'NSH', state: 'Bihar', district: 'Patna', city: 'Patna' },
        { id: 'GHS', name: 'Guwahati NSH', lat: 26.1445, lon: 91.7362, type: 'NSH', state: 'Assam', district: 'Kamrup Metropolitan', city: 'Guwahati' },
        { id: 'BHO', name: 'Bhopal NSH', lat: 23.2599, lon: 77.4126, type: 'NSH', state: 'Madhya Pradesh', district: 'Bhopal', city: 'Bhopal' },
        { id: 'IND', name: 'Indore NSH', lat: 22.7196, lon: 75.8577, type: 'NSH', state: 'Madhya Pradesh', district: 'Indore', city: 'Indore' },
        { id: 'NAG', name: 'Nagpur NSH', lat: 21.1458, lon: 79.0882, type: 'NSH', state: 'Maharashtra', district: 'Nagpur', city: 'Nagpur' },
        { id: 'VJA', name: 'Vijayawada NSH', lat: 16.5062, lon: 80.6480, type: 'NSH', state: 'Andhra Pradesh', district: 'NTR', city: 'Vijayawada' },
        { id: 'BBS', name: 'Bhubaneswar NSH', lat: 20.2961, lon: 85.8245, type: 'NSH', state: 'Odisha', district: 'Khordha', city: 'Bhubaneswar' },
        { id: 'IXC', name: 'Chandigarh NSH', lat: 30.7333, lon: 76.7794, type: 'NSH', state: 'Punjab', district: 'Chandigarh', city: 'Chandigarh' },
        { id: 'DED', name: 'Dehradun NSH', lat: 30.3165, lon: 78.0322, type: 'NSH', state: 'Uttarakhand', district: 'Dehradun', city: 'Dehradun' },
        { id: 'RPR', name: 'Raipur NSH', lat: 21.2514, lon: 81.6296, type: 'NSH', state: 'Chhattisgarh', district: 'Raipur', city: 'Raipur' },
        { id: 'RNC', name: 'Ranchi NSH', lat: 23.3441, lon: 85.3096, type: 'NSH', state: 'Jharkhand', district: 'Ranchi', city: 'Ranchi' },
        { id: 'TRV', name: 'Thiruvananthapuram NSH', lat: 8.5241, lon: 76.9366, type: 'NSH', state: 'Kerala', district: 'Thiruvananthapuram', city: 'Thiruvananthapuram' },

        // --- TIER 2 CITIES (ICH) ---
        { id: 'MYS', name: 'Mysuru ICH', lat: 12.2958, lon: 76.6394, type: 'ICH', state: 'Karnataka', district: 'Mysuru', city: 'Mysuru' },
        { id: 'UDR', name: 'Udaipur ICH', lat: 24.5854, lon: 73.7125, type: 'ICH', state: 'Rajasthan', district: 'Udaipur', city: 'Udaipur' },
        { id: 'JOD', name: 'Jodhpur ICH', lat: 26.2389, lon: 73.0243, type: 'ICH', state: 'Rajasthan', district: 'Jodhpur', city: 'Jodhpur' },
        { id: 'KOTA', name: 'Kota ICH', lat: 25.2138, lon: 75.8648, type: 'ICH', state: 'Rajasthan', district: 'Kota', city: 'Kota' },
        { id: 'VNS', name: 'Varanasi ICH', lat: 25.3176, lon: 82.9739, type: 'ICH', state: 'Uttar Pradesh', district: 'Varanasi', city: 'Varanasi' },
        { id: 'AGR', name: 'Agra ICH', lat: 27.1767, lon: 78.0081, type: 'ICH', state: 'Uttar Pradesh', district: 'Agra', city: 'Agra' },
        { id: 'CNB', name: 'Kanpur ICH', lat: 26.4499, lon: 80.3319, type: 'ICH', state: 'Uttar Pradesh', district: 'Kanpur Nagar', city: 'Kanpur' },
        { id: 'LB', name: 'Ludhiana ICH', lat: 30.9010, lon: 75.8573, type: 'ICH', state: 'Punjab', district: 'Ludhiana', city: 'Ludhiana' },
        { id: 'ASR', name: 'Amritsar ICH', lat: 31.6340, lon: 74.8723, type: 'ICH', state: 'Punjab', district: 'Amritsar', city: 'Amritsar' },
        { id: 'CJB', name: 'Coimbatore ICH', lat: 11.0168, lon: 76.9558, type: 'ICH', state: 'Tamil Nadu', district: 'Coimbatore', city: 'Coimbatore' },
        { id: 'IXM', name: 'Madurai ICH', lat: 9.9252, lon: 78.1198, type: 'ICH', state: 'Tamil Nadu', district: 'Madurai', city: 'Madurai' },
        { id: 'TRI', name: 'Trichy ICH', lat: 10.7905, lon: 78.7047, type: 'ICH', state: 'Tamil Nadu', district: 'Tiruchirappalli', city: 'Trichy' },

        { id: 'SUR', name: 'Surat ICH', lat: 21.1702, lon: 72.8311, type: 'ICH', state: 'Gujarat', district: 'Surat', city: 'Surat' },
        { id: 'RAJ', name: 'Rajkot ICH', lat: 22.3039, lon: 70.8022, type: 'ICH', state: 'Gujarat', district: 'Rajkot', city: 'Rajkot' },
        { id: 'GOA', name: 'Goa (Panaji) ICH', lat: 15.4909, lon: 73.8278, type: 'ICH', state: 'Goa', district: 'North Goa', city: 'Panaji' },

        // --- TIER 3 / DISTRICT HUBS (NEW EXPANSION) ---
        // Uttar Pradesh
        { id: 'ALI', name: 'Aligarh Div', lat: 27.8974, lon: 78.0880, type: 'ICH', state: 'Uttar Pradesh', district: 'Aligarh', city: 'Aligarh' },
        { id: 'JHS', name: 'Jhansi Div', lat: 25.4484, lon: 78.5685, type: 'ICH', state: 'Uttar Pradesh', district: 'Jhansi', city: 'Jhansi' },
        { id: 'MRT', name: 'Meerut Div', lat: 28.9845, lon: 77.7064, type: 'ICH', state: 'Uttar Pradesh', district: 'Meerut', city: 'Meerut' },
        { id: 'GKP', name: 'Gorakhpur Div', lat: 26.7606, lon: 83.3732, type: 'ICH', state: 'Uttar Pradesh', district: 'Gorakhpur', city: 'Gorakhpur' },
        { id: 'PRJ', name: 'Prayagraj (Allahabad)', lat: 25.4358, lon: 81.8463, type: 'ICH', state: 'Uttar Pradesh', district: 'Prayagraj', city: 'Prayagraj' },
        { id: 'BLY', name: 'Bareilly Div', lat: 28.3670, lon: 79.4304, type: 'ICH', state: 'Uttar Pradesh', district: 'Bareilly', city: 'Bareilly' },

        // Maharashtra
        { id: 'AUR', name: 'Aurangabad (Chb. Sambhaji Nagar)', lat: 19.8762, lon: 75.3433, type: 'ICH', state: 'Maharashtra', district: 'Aurangabad', city: 'Aurangabad' },
        { id: 'NAS', name: 'Nashik Div', lat: 19.9975, lon: 73.7898, type: 'ICH', state: 'Maharashtra', district: 'Nashik', city: 'Nashik' },
        { id: 'KOL', name: 'Kolhapur Div', lat: 16.7050, lon: 74.2433, type: 'ICH', state: 'Maharashtra', district: 'Kolhapur', city: 'Kolhapur' },
        { id: 'SOL', name: 'Solapur Div', lat: 17.6599, lon: 75.9064, type: 'ICH', state: 'Maharashtra', district: 'Solapur', city: 'Solapur' },
        { id: 'AMI', name: 'Amravati Div', lat: 20.9320, lon: 77.7523, type: 'ICH', state: 'Maharashtra', district: 'Amravati', city: 'Amravati' },

        // Karnataka
        { id: 'HUBL', name: 'Hubli Div', lat: 15.3647, lon: 75.1240, type: 'ICH', state: 'Karnataka', district: 'Dharwad', city: 'Hubli' },
        { id: 'MANG', name: 'Mangalore Div', lat: 12.9141, lon: 74.8560, type: 'ICH', state: 'Karnataka', district: 'Dakshina Kannada', city: 'Mangalore' },
        { id: 'BGM', name: 'Belagavi Div', lat: 15.8497, lon: 74.4977, type: 'ICH', state: 'Karnataka', district: 'Belagavi', city: 'Belagavi' },
        { id: 'DAV', name: 'Davangere Div', lat: 14.4644, lon: 75.9218, type: 'ICH', state: 'Karnataka', district: 'Davangere', city: 'Davangere' },

        // Tamil Nadu
        { id: 'SLM', name: 'Salem Div', lat: 11.6643, lon: 78.1460, type: 'ICH', state: 'Tamil Nadu', district: 'Salem', city: 'Salem' },
        { id: 'VEL', name: 'Vellore Div', lat: 12.9165, lon: 79.1325, type: 'ICH', state: 'Tamil Nadu', district: 'Vellore', city: 'Vellore' },
        { id: 'TNJ', name: 'Thanjavur Div', lat: 10.7870, lon: 79.1378, type: 'ICH', state: 'Tamil Nadu', district: 'Thanjavur', city: 'Thanjavur' },
        { id: 'TNV', name: 'Tirunelveli Div', lat: 8.7139, lon: 77.7567, type: 'ICH', state: 'Tamil Nadu', district: 'Tirunelveli', city: 'Tirunelveli' },

        // Andhra / Telangana
        { id: 'TIR', name: 'Tirupati Div', lat: 13.6288, lon: 79.4192, type: 'ICH', state: 'Andhra Pradesh', district: 'Tirupati', city: 'Tirupati' },
        { id: 'KUR', name: 'Kurnool Div', lat: 15.8281, lon: 78.0373, type: 'ICH', state: 'Andhra Pradesh', district: 'Kurnool', city: 'Kurnool' },
        { id: 'WAR', name: 'Warangal Div', lat: 17.9689, lon: 79.5941, type: 'ICH', state: 'Telangana', district: 'Warangal', city: 'Warangal' },
        { id: 'KMN', name: 'Karimnagar Div', lat: 18.4386, lon: 79.1288, type: 'ICH', state: 'Telangana', district: 'Karimnagar', city: 'Karimnagar' },

        // Kerala
        { id: 'CAL', name: 'Kozhikode (Calicut) Div', lat: 11.2588, lon: 75.7804, type: 'ICH', state: 'Kerala', district: 'Kozhikode', city: 'Kozhikode' },
        { id: 'TCR', name: 'Thrissur Div', lat: 10.5276, lon: 76.2144, type: 'ICH', state: 'Kerala', district: 'Thrissur', city: 'Thrissur' },

        // Bihar
        { id: 'GAYA', name: 'Gaya Div', lat: 24.7914, lon: 85.0002, type: 'ICH', state: 'Bihar', district: 'Gaya', city: 'Gaya' },
        { id: 'MUZ', name: 'Muzaffarpur Div', lat: 26.1197, lon: 85.3910, type: 'ICH', state: 'Bihar', district: 'Muzaffarpur', city: 'Muzaffarpur' },
        { id: 'BJU', name: 'Barauni (Begusarai) Div', lat: 25.4398, lon: 86.0357, type: 'ICH', state: 'Bihar', district: 'Begusarai', city: 'Begusarai' },

        // Madhya Pradesh
        { id: 'GWL', name: 'Gwalior Div', lat: 26.2183, lon: 78.1828, type: 'ICH', state: 'Madhya Pradesh', district: 'Gwalior', city: 'Gwalior' },
        { id: 'JBP', name: 'Jabalpur Div', lat: 23.1815, lon: 79.9864, type: 'ICH', state: 'Madhya Pradesh', district: 'Jabalpur', city: 'Jabalpur' },

        // Gujarat
        { id: 'BRD', name: 'Vadodara (Baroda) Div', lat: 22.3072, lon: 73.1812, type: 'ICH', state: 'Gujarat', district: 'Vadodara', city: 'Vadodara' },
        { id: 'BHJ', name: 'Bhuj Div', lat: 23.2420, lon: 69.6669, type: 'ICH', state: 'Gujarat', district: 'Kutch', city: 'Bhuj' },

        // Punjab / Haryana
        { id: 'PTA', name: 'Patiala Div', lat: 30.3398, lon: 76.3869, type: 'ICH', state: 'Punjab', district: 'Patiala', city: 'Patiala' },
        { id: 'UMB', name: 'Ambala Div', lat: 30.3782, lon: 76.7767, type: 'ICH', state: 'Haryana', district: 'Ambala', city: 'Ambala' },

        // --- PHASE 3 EXPANSION (East/Central) ---
        // Odisha
        { id: 'CTC', name: 'Cuttack Div', lat: 20.4625, lon: 85.8828, type: 'ICH', state: 'Odisha', district: 'Cuttack', city: 'Cuttack' },
        { id: 'ROU', name: 'Rourkela Div', lat: 22.2604, lon: 84.8536, type: 'ICH', state: 'Odisha', district: 'Sundargarh', city: 'Rourkela' },
        { id: 'SBP', name: 'Sambalpur Div', lat: 21.4669, lon: 83.9812, type: 'ICH', state: 'Odisha', district: 'Sambalpur', city: 'Sambalpur' },

        // West Bengal
        { id: 'SIL', name: 'Siliguri Div', lat: 26.7271, lon: 88.3953, type: 'ICH', state: 'West Bengal', district: 'Darjeeling', city: 'Siliguri' },
        { id: 'ASN', name: 'Asansol Div', lat: 23.6739, lon: 86.9524, type: 'ICH', state: 'West Bengal', district: 'Paschim Bardhaman', city: 'Asansol' },
        { id: 'DGP', name: 'Durgapur Div', lat: 23.5204, lon: 87.3119, type: 'ICH', state: 'West Bengal', district: 'Paschim Bardhaman', city: 'Durgapur' },
        { id: 'KGP', name: 'Kharagpur Div', lat: 22.3460, lon: 87.2320, type: 'ICH', state: 'West Bengal', district: 'Paschim Medinipur', city: 'Kharagpur' },

        // Assam / NE
        { id: 'SCL', name: 'Silchar Div', lat: 24.8170, lon: 92.8002, type: 'ICH', state: 'Assam', district: 'Cachar', city: 'Silchar' },
        { id: 'DIB', name: 'Dibrugarh Div', lat: 27.4728, lon: 94.9120, type: 'ICH', state: 'Assam', district: 'Dibrugarh', city: 'Dibrugarh' },

        // Jharkhand
        { id: 'JMS', name: 'Jamshedpur Div', lat: 22.8046, lon: 86.2029, type: 'ICH', state: 'Jharkhand', district: 'East Singhbhum', city: 'Jamshedpur' },
        { id: 'DHN', name: 'Dhanbad Div', lat: 23.7957, lon: 86.4304, type: 'ICH', state: 'Jharkhand', district: 'Dhanbad', city: 'Dhanbad' },

        // Chhattisgarh
        { id: 'BSP', name: 'Bilaspur Div', lat: 22.0797, lon: 82.1409, type: 'ICH', state: 'Chhattisgarh', district: 'Bilaspur', city: 'Bilaspur' },
        { id: 'DURG', name: 'Durg Div', lat: 21.1904, lon: 81.2849, type: 'ICH', state: 'Chhattisgarh', district: 'Durg', city: 'Durg' },

        // Uttarakhand
        { id: 'HW', name: 'Haridwar Div', lat: 29.9457, lon: 78.1642, type: 'ICH', state: 'Uttarakhand', district: 'Haridwar', city: 'Haridwar' },
        { id: 'HLD', name: 'Haldwani Div', lat: 29.2183, lon: 79.5130, type: 'ICH', state: 'Uttarakhand', district: 'Nainital', city: 'Haldwani' },

        // Himachal
        { id: 'SML', name: 'Shimla Div', lat: 31.1048, lon: 77.1734, type: 'ICH', state: 'Himachal Pradesh', district: 'Shimla', city: 'Shimla' },

        // --- PHASE 4 EXPANSION (North/West/South) ---
        // Jammu & Kashmir
        { id: 'SXR', name: 'Srinagar Div', lat: 34.0837, lon: 74.7973, type: 'ICH', state: 'Jammu and Kashmir', district: 'Srinagar', city: 'Srinagar' },
        { id: 'IXJ', name: 'Jammu Div', lat: 32.7266, lon: 74.8570, type: 'ICH', state: 'Jammu and Kashmir', district: 'Jammu', city: 'Jammu' },

        // Rajasthan Expansion
        { id: 'BKB', name: 'Bikaner Div', lat: 28.0229, lon: 73.3119, type: 'ICH', state: 'Rajasthan', district: 'Bikaner', city: 'Bikaner' },
        { id: 'JSA', name: 'Jaisalmer Div', lat: 26.9157, lon: 70.9083, type: 'ICH', state: 'Rajasthan', district: 'Jaisalmer', city: 'Jaisalmer' },
        { id: 'AJM', name: 'Ajmer Div', lat: 26.4499, lon: 74.6399, type: 'ICH', state: 'Rajasthan', district: 'Ajmer', city: 'Ajmer' },

        // Gujarat Expansion
        { id: 'JAM', name: 'Jamnagar Div', lat: 22.4707, lon: 70.0577, type: 'ICH', state: 'Gujarat', district: 'Jamnagar', city: 'Jamnagar' },
        { id: 'BHV', name: 'Bhavnagar Div', lat: 21.7645, lon: 72.1519, type: 'ICH', state: 'Gujarat', district: 'Bhavnagar', city: 'Bhavnagar' },

        // Karnataka Expansion
        { id: 'GBG', name: 'Gulbarga (Kalaburagi)', lat: 17.3297, lon: 76.8343, type: 'ICH', state: 'Karnataka', district: 'Kalaburagi', city: 'Gulbarga' },
        { id: 'BLY_K', name: 'Bellary Div', lat: 15.1394, lon: 76.9214, type: 'ICH', state: 'Karnataka', district: 'Ballari', city: 'Bellary' },

        // Tamil Nadu Expansion
        { id: 'ERD', name: 'Erode Div', lat: 11.3410, lon: 77.7172, type: 'ICH', state: 'Tamil Nadu', district: 'Erode', city: 'Erode' },
        { id: 'TUP', name: 'Tiruppur Div', lat: 11.1085, lon: 77.3411, type: 'ICH', state: 'Tamil Nadu', district: 'Tiruppur', city: 'Tiruppur' },

        // Uttar Pradesh Expansion
        { id: 'MBD', name: 'Moradabad Div', lat: 28.8386, lon: 78.7733, type: 'ICH', state: 'Uttar Pradesh', district: 'Moradabad', city: 'Moradabad' },
        { id: 'SRE', name: 'Saharanpur Div', lat: 29.9640, lon: 77.5448, type: 'ICH', state: 'Uttar Pradesh', district: 'Saharanpur', city: 'Saharanpur' },

        // --- PHASE 5 EXPANSION (North East & Islands) ---
        // North East (Seven Sisters)
        { id: 'IXA', name: 'Agartala Div', lat: 23.8315, lon: 91.2868, type: 'ICH', state: 'Tripura', district: 'West Tripura', city: 'Agartala' },
        { id: 'IMF', name: 'Imphal Div', lat: 24.8170, lon: 93.9368, type: 'ICH', state: 'Manipur', district: 'Imphal West', city: 'Imphal' },
        { id: 'DMU', name: 'Dimapur (Nagaland)', lat: 25.8629, lon: 93.7578, type: 'ICH', state: 'Nagaland', district: 'Dimapur', city: 'Dimapur' },
        { id: 'SHL', name: 'Shillong Div', lat: 25.5788, lon: 91.8933, type: 'ICH', state: 'Meghalaya', district: 'East Khasi Hills', city: 'Shillong' },

        // Islands (Critical for India Post)
        { id: 'IXZ', name: 'Port Blair HO', lat: 11.6234, lon: 92.7265, type: 'ICH', state: 'Andaman and Nicobar Islands', district: 'South Andaman', city: 'Port Blair' },

        // Andhra Expansion
        { id: 'GNT', name: 'Guntur Div', lat: 16.3067, lon: 80.4365, type: 'ICH', state: 'Andhra Pradesh', district: 'Guntur', city: 'Guntur' },
        { id: 'NLR', name: 'Nellore Div', lat: 14.4426, lon: 79.9865, type: 'ICH', state: 'Andhra Pradesh', district: 'Nellore', city: 'Nellore' },

        // Haryana Expansion
        { id: 'PNP', name: 'Panipat Div', lat: 29.3909, lon: 76.9635, type: 'ICH', state: 'Haryana', district: 'Panipat', city: 'Panipat' },

        // --- HIERARCHY DEPTH (Granular HOs & SOs) ---
        // Delhi (District: New Delhi)
        { id: 'CP_HO', name: 'Connaught Place HO', lat: 28.6304, lon: 77.2177, type: 'PO', state: 'Delhi', district: 'New Delhi', city: 'Connaught Place' },
        { id: 'SANSAD_HO', name: 'Sansad Marg HO', lat: 28.6270, lon: 77.2150, type: 'PO', state: 'Delhi', district: 'New Delhi', city: 'Connaught Place' }, // 2 Hubs in 1 City
        { id: 'CHAN_SO', name: 'Chanakyapuri SO', lat: 28.5900, lon: 77.1800, type: 'PO', state: 'Delhi', district: 'New Delhi', city: 'Chanakyapuri' },

        // --- PHASE 6: HYPER-LOCAL (Neighborhoods) ---
        // Delhi Additions
        { id: 'ROH_HO', name: 'Rohini HO', lat: 28.7072, lon: 77.1352, type: 'PO', state: 'Delhi', district: 'North West Delhi', city: 'Rohini' },
        { id: 'SAK_SO', name: 'Saket SO', lat: 28.5209, lon: 77.2088, type: 'PO', state: 'Delhi', district: 'South Delhi', city: 'Saket' },
        { id: 'DWK_SO', name: 'Dwarka SO', lat: 28.5921, lon: 77.0460, type: 'PO', state: 'Delhi', district: 'South West Delhi', city: 'Dwarka' },
        { id: 'LXM_SO', name: 'Laxmi Nagar SO', lat: 28.6366, lon: 77.2750, type: 'PO', state: 'Delhi', district: 'East Delhi', city: 'Laxmi Nagar' },

        // Mumbai Additions (Suburban)
        { id: 'MUM_GPO', name: 'Mumbai GPO', lat: 18.9400, lon: 72.8350, type: 'PO', state: 'Maharashtra', district: 'Mumbai City', city: 'Fort' },
        { id: 'NAR_SO', name: 'Nariman Point SO', lat: 18.9250, lon: 72.8230, type: 'PO', state: 'Maharashtra', district: 'Mumbai City', city: 'Nariman Point' },
        { id: 'DAD_HO', name: 'Dadar HO', lat: 19.0178, lon: 72.8467, type: 'PO', state: 'Maharashtra', district: 'Mumbai City', city: 'Dadar' },
        { id: 'BAN_HO', name: 'Bandra HO', lat: 19.0596, lon: 72.8295, type: 'PO', state: 'Maharashtra', district: 'Mumbai Suburban', city: 'Bandra' },
        { id: 'AND_HO', name: 'Andheri HO', lat: 19.1197, lon: 72.8464, type: 'PO', state: 'Maharashtra', district: 'Mumbai Suburban', city: 'Andheri' },
        { id: 'BVI_HO', name: 'Borivali HO', lat: 19.2288, lon: 72.8541, type: 'PO', state: 'Maharashtra', district: 'Mumbai Suburban', city: 'Borivali' },
        { id: 'CHM_SO', name: 'Chembur SO', lat: 19.0522, lon: 72.9005, type: 'PO', state: 'Maharashtra', district: 'Mumbai Suburban', city: 'Chembur' },

        // Bangalore Additions (Tech Hubs)
        { id: 'WHT_SO', name: 'Whitefield SO', lat: 12.9698, lon: 77.7499, type: 'PO', state: 'Karnataka', district: 'Bangalore Urban', city: 'Whitefield' },
        { id: 'ELE_SO', name: 'Electronic City SO', lat: 12.8399, lon: 77.6770, type: 'PO', state: 'Karnataka', district: 'Bangalore Urban', city: 'Electronic City' },
        { id: 'MAL_SO', name: 'Malleshwaram SO', lat: 13.0031, lon: 77.5643, type: 'PO', state: 'Karnataka', district: 'Bangalore Urban', city: 'Malleshwaram' },

        // Chennai Additions
        { id: 'TNR_HO', name: 'T. Nagar HO', lat: 13.0418, lon: 80.2341, type: 'PO', state: 'Tamil Nadu', district: 'Chennai', city: 'T. Nagar' },
        { id: 'ANR_SO', name: 'Anna Nagar SO', lat: 13.0850, lon: 80.2101, type: 'PO', state: 'Tamil Nadu', district: 'Chennai', city: 'Anna Nagar' },
        { id: 'ADY_SO', name: 'Adyar SO', lat: 13.0012, lon: 80.2565, type: 'PO', state: 'Tamil Nadu', district: 'Chennai', city: 'Adyar' },

        // Kolkata Additions
        { id: 'HOW_HO', name: 'Howrah HO', lat: 22.5958, lon: 88.3426, type: 'PO', state: 'West Bengal', district: 'Howrah', city: 'Howrah' },
        { id: 'SL_SO', name: 'Salt Lake SO', lat: 22.5867, lon: 88.4173, type: 'PO', state: 'West Bengal', district: 'North 24 Parganas', city: 'Salt Lake' },
        { id: 'PRK_HO', name: 'Park Street HO', lat: 22.5512, lon: 88.3528, type: 'PO', state: 'West Bengal', district: 'Kolkata', city: 'Park Street' },
        { id: 'IND_SO', name: 'Indiranagar SO', lat: 12.9784, lon: 77.6408, type: 'PO', state: 'Karnataka', district: 'Bangalore Urban', city: 'Indiranagar' },
        { id: 'JAY_HO', name: 'Jayanagar HO', lat: 12.9250, lon: 77.5840, type: 'PO', state: 'Karnataka', district: 'Bangalore Urban', city: 'Jayanagar' },
        { id: 'KOR_SO', name: 'Koramangala SO', lat: 12.9352, lon: 77.6245, type: 'PO', state: 'Karnataka', district: 'Bangalore Urban', city: 'Koramangala' },

        // --- PHASE 7: PAN-INDIA GRANULARITY (Capitals) ---
        // Jaipur (Rajasthan)
        { id: 'JAI_GPO', name: 'Jaipur GPO', lat: 26.9124, lon: 75.7873, type: 'PO', state: 'Rajasthan', district: 'Jaipur', city: 'Jaipur' }, // Center
        { id: 'MAN_SO', name: 'Mansarovar SO', lat: 26.8640, lon: 75.7592, type: 'PO', state: 'Rajasthan', district: 'Jaipur', city: 'Mansarovar' },
        { id: 'MAL_JP_SO', name: 'Malviya Nagar SO', lat: 26.8549, lon: 75.8243, type: 'PO', state: 'Rajasthan', district: 'Jaipur', city: 'Malviya Nagar' },

        // Ahmedabad (Gujarat)
        { id: 'AMD_GPO', name: 'Ahmedabad GPO', lat: 23.0235, lon: 72.5850, type: 'PO', state: 'Gujarat', district: 'Ahmedabad', city: 'Ahmedabad' },
        { id: 'NAV_SO', name: 'Navrangpura SO', lat: 23.0365, lon: 72.5611, type: 'PO', state: 'Gujarat', district: 'Ahmedabad', city: 'Navrangpura' },
        { id: 'MAN_AD_SO', name: 'Maninagar SO', lat: 23.0003, lon: 72.6047, type: 'PO', state: 'Gujarat', district: 'Ahmedabad', city: 'Maninagar' },

        // Lucknow (Uttar Pradesh)
        { id: 'LKO_GPO', name: 'Lucknow GPO', lat: 26.8480, lon: 80.9450, type: 'PO', state: 'Uttar Pradesh', district: 'Lucknow', city: 'Hazratganj' },
        { id: 'ALI_SO', name: 'Aliganj SO', lat: 26.9032, lon: 80.9575, type: 'PO', state: 'Uttar Pradesh', district: 'Lucknow', city: 'Aliganj' },
        { id: 'GOM_SO', name: 'Gomti Nagar SO', lat: 26.8625, lon: 81.0063, type: 'PO', state: 'Uttar Pradesh', district: 'Lucknow', city: 'Gomti Nagar' },

        // Hyderabad (Telangana)
        { id: 'HYD_GPO', name: 'Hyderabad GPO', lat: 17.3875, lon: 78.4750, type: 'PO', state: 'Telangana', district: 'Hyderabad', city: 'Abids' },
        { id: 'BAN_HY_SO', name: 'Banjara Hills SO', lat: 17.4137, lon: 78.4418, type: 'PO', state: 'Telangana', district: 'Hyderabad', city: 'Banjara Hills' },
        { id: 'SEC_HO', name: 'Secunderabad HO', lat: 17.4399, lon: 78.4983, type: 'PO', state: 'Telangana', district: 'Hyderabad', city: 'Secunderabad' },

        // Kochi (Kerala)
        { id: 'ERK_HO', name: 'Ernakulam HO', lat: 9.9700, lon: 76.2800, type: 'PO', state: 'Kerala', district: 'Ernakulam', city: 'Ernakulam' },
        { id: 'FTK_SO', name: 'Fort Kochi SO', lat: 9.9650, lon: 76.2420, type: 'PO', state: 'Kerala', district: 'Ernakulam', city: 'Fort Kochi' },
        { id: 'KAL_SO', name: 'Kaloor SO', lat: 9.9980, lon: 76.2950, type: 'PO', state: 'Kerala', district: 'Ernakulam', city: 'Kaloor' },

        // --- PHASE 8: KARNATAKA DEEP DIVE ---
        // Mysuru (Mysore)
        { id: 'MYS_GPO', name: 'Mysuru HO', lat: 12.3050, lon: 76.6550, type: 'PO', state: 'Karnataka', district: 'Mysuru', city: 'Mysuru' },
        { id: 'SAR_SO', name: 'Saraswathipuram SO', lat: 12.2980, lon: 76.6320, type: 'PO', state: 'Karnataka', district: 'Mysuru', city: 'Saraswathipuram' },
        { id: 'VVM_SO', name: 'V.V. Mohalla SO', lat: 12.3200, lon: 76.6400, type: 'PO', state: 'Karnataka', district: 'Mysuru', city: 'V.V. Mohalla' },
        { id: 'KUV_SO', name: 'Kuvempunagar SO', lat: 12.2850, lon: 76.6300, type: 'PO', state: 'Karnataka', district: 'Mysuru', city: 'Kuvempunagar' },

        // Hubli-Dharwad
        { id: 'UBL_HO', name: 'Hubli HO', lat: 15.3647, lon: 75.1240, type: 'PO', state: 'Karnataka', district: 'Dharwad', city: 'Hubli' },
        { id: 'DWD_HO', name: 'Dharwad HO', lat: 15.4589, lon: 75.0078, type: 'PO', state: 'Karnataka', district: 'Dharwad', city: 'Dharwad' },
        { id: 'VID_SO', name: 'Vidyanagar SO', lat: 15.3700, lon: 75.1300, type: 'PO', state: 'Karnataka', district: 'Dharwad', city: 'Hubli' },
        { id: 'NAV_SO_KA', name: 'Navanagar SO', lat: 15.3900, lon: 75.0800, type: 'PO', state: 'Karnataka', district: 'Dharwad', city: 'Hubli' },

        // Mangalore (Mangaluru)
        { id: 'MNG_HO', name: 'Mangalore HO', lat: 12.8700, lon: 74.8400, type: 'PO', state: 'Karnataka', district: 'Dakshina Kannada', city: 'Mangalore' },
        { id: 'KAN_SO', name: 'Kankanady SO', lat: 12.8750, lon: 74.8550, type: 'PO', state: 'Karnataka', district: 'Dakshina Kannada', city: 'Mangalore' },
        { id: 'SUR_SO', name: 'Surathkal SO', lat: 13.0030, lon: 74.7960, type: 'PO', state: 'Karnataka', district: 'Dakshina Kannada', city: 'Surathkal' },
        { id: 'PAN_SO', name: 'Panambur SO', lat: 12.9600, lon: 74.8100, type: 'PO', state: 'Karnataka', district: 'Dakshina Kannada', city: 'Mangalore' },

        // Belagavi (Belgaum)
        { id: 'BGM_HO', name: 'Belagavi HO', lat: 15.8500, lon: 74.5000, type: 'PO', state: 'Karnataka', district: 'Belagavi', city: 'Belagavi' },
        { id: 'TIL_SO', name: 'Tilakwadi SO', lat: 15.8450, lon: 74.5100, type: 'PO', state: 'Karnataka', district: 'Belagavi', city: 'Belagavi' },
        { id: 'CMP_SO', name: 'Camp SO', lat: 15.8600, lon: 74.5200, type: 'PO', state: 'Karnataka', district: 'Belagavi', city: 'Belagavi' },
        { id: 'SHA_SO', name: 'Shahapur SO', lat: 15.8400, lon: 74.5050, type: 'PO', state: 'Karnataka', district: 'Belagavi', city: 'Belagavi' },

        // Gulbarga (Kalaburagi)
        { id: 'GBG_HO', name: 'Gulbarga HO', lat: 17.3300, lon: 76.8350, type: 'PO', state: 'Karnataka', district: 'Kalaburagi', city: 'Gulbarga' },
        { id: 'STR_SO', name: 'Station Road SO', lat: 17.3400, lon: 76.8400, type: 'PO', state: 'Karnataka', district: 'Kalaburagi', city: 'Gulbarga' },
        { id: 'BRA_SO', name: 'Brahmpur SO', lat: 17.3250, lon: 76.8300, type: 'PO', state: 'Karnataka', district: 'Kalaburagi', city: 'Gulbarga' },
        { id: 'UNI_SO', name: 'University SO', lat: 17.3500, lon: 76.8500, type: 'PO', state: 'Karnataka', district: 'Kalaburagi', city: 'Gulbarga' },



        // --- PHASE 9: NATIONAL DEEPENING (Batch 1) ---
        // Pune (Maharashtra)
        { id: 'PUN_GPO', name: 'Pune GPO', lat: 18.5204, lon: 73.8700, type: 'PO', state: 'Maharashtra', district: 'Pune', city: 'Pune' },
        { id: 'DEC_HO', name: 'Deccan Gymkhana HO', lat: 18.5150, lon: 73.8350, type: 'PO', state: 'Maharashtra', district: 'Pune', city: 'Deccan' },
        { id: 'SHI_SO', name: 'Shivajinagar SO', lat: 18.5300, lon: 73.8500, type: 'PO', state: 'Maharashtra', district: 'Pune', city: 'Shivajinagar' },
        { id: 'PIM_HO', name: 'Pimpri HO', lat: 18.6250, lon: 73.8000, type: 'PO', state: 'Maharashtra', district: 'Pune', city: 'Pimpri' },
        { id: 'CHI_SO', name: 'Chinchwad SO', lat: 18.6300, lon: 73.7800, type: 'PO', state: 'Maharashtra', district: 'Pune', city: 'Chinchwad' },

        // Patna (Bihar)
        { id: 'PAT_GPO', name: 'Patna GPO', lat: 25.6100, lon: 85.1400, type: 'PO', state: 'Bihar', district: 'Patna', city: 'Patna' },
        { id: 'BOR_SO', name: 'Boring Road SO', lat: 25.6150, lon: 85.1200, type: 'PO', state: 'Bihar', district: 'Patna', city: 'Patna' },
        { id: 'KAN_PT_SO', name: 'Kankarbagh SO', lat: 25.5900, lon: 85.1500, type: 'PO', state: 'Bihar', district: 'Patna', city: 'Patna' },
        { id: 'PAT_CT_SO', name: 'Patna City SO', lat: 25.6000, lon: 85.1900, type: 'PO', state: 'Bihar', district: 'Patna', city: 'Patna City' },

        // Bhopal (Madhya Pradesh)
        { id: 'BHO_GPO', name: 'Bhopal GPO', lat: 23.2600, lon: 77.4000, type: 'PO', state: 'Madhya Pradesh', district: 'Bhopal', city: 'Bhopal' },
        { id: 'TT_HO', name: 'TT Nagar HO', lat: 23.2400, lon: 77.4100, type: 'PO', state: 'Madhya Pradesh', district: 'Bhopal', city: 'TT Nagar' },
        { id: 'BHL_SO', name: 'BHEL SO', lat: 23.2500, lon: 77.4500, type: 'PO', state: 'Madhya Pradesh', district: 'Bhopal', city: 'BHEL' },
        { id: 'MP_NGR_SO', name: 'MP Nagar SO', lat: 23.2300, lon: 77.4300, type: 'PO', state: 'Madhya Pradesh', district: 'Bhopal', city: 'MP Nagar' },

        // Indore (Madhya Pradesh)
        { id: 'IND_GPO', name: 'Indore GPO', lat: 22.7200, lon: 75.8600, type: 'PO', state: 'Madhya Pradesh', district: 'Indore', city: 'Indore' },
        { id: 'VIJ_SO', name: 'Vijay Nagar SO', lat: 22.7500, lon: 75.8900, type: 'PO', state: 'Madhya Pradesh', district: 'Indore', city: 'Vijay Nagar' },
        { id: 'PAL_SO', name: 'Palasia SO', lat: 22.7300, lon: 75.8800, type: 'PO', state: 'Madhya Pradesh', district: 'Indore', city: 'Palasia' },
        { id: 'MHW_HO', name: 'Mhow HO', lat: 22.5500, lon: 75.7600, type: 'PO', state: 'Madhya Pradesh', district: 'Indore', city: 'Mhow' },

        // Nagpur (Maharashtra)
        { id: 'NAG_GPO', name: 'Nagpur GPO', lat: 21.1500, lon: 79.0800, type: 'PO', state: 'Maharashtra', district: 'Nagpur', city: 'Nagpur' },
        { id: 'SIT_SO', name: 'Sitabuldi SO', lat: 21.1450, lon: 79.0700, type: 'PO', state: 'Maharashtra', district: 'Nagpur', city: 'Sitabuldi' },
        { id: 'DHA_SO', name: 'Dharampeth SO', lat: 21.1400, lon: 79.0600, type: 'PO', state: 'Maharashtra', district: 'Nagpur', city: 'Dharampeth' },
        { id: 'ITW_SO', name: 'Itwari SO', lat: 21.1600, lon: 79.1100, type: 'PO', state: 'Maharashtra', district: 'Nagpur', city: 'Itwari' },



        // --- PHASE 9: NATIONAL DEEPENING (Batch 2) ---
        // Bhubaneswar (Odisha)
        { id: 'BBS_GPO', name: 'Bhubaneswar GPO', lat: 20.2961, lon: 85.8245, type: 'PO', state: 'Odisha', district: 'Khordha', city: 'Bhubaneswar' },
        { id: 'SAH_SO', name: 'Saheed Nagar SO', lat: 20.2900, lon: 85.8400, type: 'PO', state: 'Odisha', district: 'Khordha', city: 'Saheed Nagar' },
        { id: 'CSP_SO', name: 'Chandrasekharpur SO', lat: 20.3200, lon: 85.8100, type: 'PO', state: 'Odisha', district: 'Khordha', city: 'Chandrasekharpur' },
        { id: 'KHA_SO', name: 'Khandagiri SO', lat: 20.2600, lon: 85.7900, type: 'PO', state: 'Odisha', district: 'Khordha', city: 'Khandagiri' },

        // Chandigarh (UT)
        { id: 'CHD_GPO', name: 'Chandigarh GPO', lat: 30.7333, lon: 76.7794, type: 'PO', state: 'Chandigarh', district: 'Chandigarh', city: 'Chandigarh' },
        { id: 'SEC17_SO', name: 'Sector 17 SO', lat: 30.7400, lon: 76.7800, type: 'PO', state: 'Chandigarh', district: 'Chandigarh', city: 'Sector 17' },
        { id: 'SEC34_SO', name: 'Sector 34 SO', lat: 30.7200, lon: 76.7600, type: 'PO', state: 'Chandigarh', district: 'Chandigarh', city: 'Sector 34' },
        { id: 'MAN_TR_SO', name: 'Manimajra SO', lat: 30.7100, lon: 76.8400, type: 'PO', state: 'Chandigarh', district: 'Chandigarh', city: 'Manimajra' },

        // Dehradun (Uttarakhand)
        { id: 'DDN_GPO', name: 'Dehradun GPO', lat: 30.3165, lon: 78.0322, type: 'PO', state: 'Uttarakhand', district: 'Dehradun', city: 'Dehradun' },
        { id: 'RAJ_RD_SO', name: 'Rajpur Road SO', lat: 30.3300, lon: 78.0400, type: 'PO', state: 'Uttarakhand', district: 'Dehradun', city: 'Rajpur Road' },
        { id: 'PRE_NGR_SO', name: 'Prem Nagar SO', lat: 30.3400, lon: 77.9600, type: 'PO', state: 'Uttarakhand', district: 'Dehradun', city: 'Prem Nagar' },
        { id: 'CLE_TW_SO', name: 'Clement Town SO', lat: 30.2700, lon: 78.0100, type: 'PO', state: 'Uttarakhand', district: 'Dehradun', city: 'Clement Town' },

        // Raipur (Chhattisgarh)
        { id: 'RPR_GPO', name: 'Raipur GPO', lat: 21.2514, lon: 81.6296, type: 'PO', state: 'Chhattisgarh', district: 'Raipur', city: 'Raipur' },
        { id: 'PAN_RP_SO', name: 'Pandri SO', lat: 21.2600, lon: 81.6400, type: 'PO', state: 'Chhattisgarh', district: 'Raipur', city: 'Pandri' },
        { id: 'TAT_SO', name: 'Tatibandh SO', lat: 21.2400, lon: 81.5800, type: 'PO', state: 'Chhattisgarh', district: 'Raipur', city: 'Tatibandh' },
        { id: 'SHA_NGR_SO', name: 'Shankar Nagar SO', lat: 21.2700, lon: 81.6600, type: 'PO', state: 'Chhattisgarh', district: 'Raipur', city: 'Shankar Nagar' },

        // Ranchi (Jharkhand)
        { id: 'RNC_GPO', name: 'Ranchi GPO', lat: 23.3441, lon: 85.3096, type: 'PO', state: 'Jharkhand', district: 'Ranchi', city: 'Ranchi' },
        { id: 'DOR_SO', name: 'Doranda SO', lat: 23.3300, lon: 85.3200, type: 'PO', state: 'Jharkhand', district: 'Ranchi', city: 'Doranda' },
        { id: 'RAT_SO', name: 'Ratu Road SO', lat: 23.3500, lon: 85.2800, type: 'PO', state: 'Jharkhand', district: 'Ranchi', city: 'Ratu Road' },
        { id: 'HIN_SO', name: 'Hindpiri SO', lat: 23.3600, lon: 85.3100, type: 'PO', state: 'Jharkhand', district: 'Ranchi', city: 'Hindpiri' },



        // --- PHASE 9: NATIONAL DEEPENING (Batch 3) ---
        // Vijayawada (Andhra Pradesh)
        { id: 'BZA_GPO', name: 'Vijayawada GPO', lat: 16.5062, lon: 80.6480, type: 'PO', state: 'Andhra Pradesh', district: 'Vijayawada', city: 'Vijayawada' },
        { id: 'BEN_CIR_SO', name: 'Benz Circle SO', lat: 16.5000, lon: 80.6600, type: 'PO', state: 'Andhra Pradesh', district: 'Vijayawada', city: 'Benz Circle' },
        { id: 'GOV_PET_SO', name: 'Governorpet SO', lat: 16.5100, lon: 80.6300, type: 'PO', state: 'Andhra Pradesh', district: 'Vijayawada', city: 'Governorpet' },
        { id: 'PAT_MATA_SO', name: 'Patamata SO', lat: 16.4900, lon: 80.6700, type: 'PO', state: 'Andhra Pradesh', district: 'Vijayawada', city: 'Patamata' },

        // Trivandrum (Kerala) - Adding depth to TVM
        { id: 'TVM_GPO', name: 'Trivandrum GPO', lat: 8.4875, lon: 76.9525, type: 'PO', state: 'Kerala', district: 'Thiruvananthapuram', city: 'Trivandrum' },
        { id: 'THA_SO', name: 'Thampanoor SO', lat: 8.4900, lon: 76.9600, type: 'PO', state: 'Kerala', district: 'Thiruvananthapuram', city: 'Thampanoor' },
        { id: 'KOW_SO', name: 'Kowdiar SO', lat: 8.5200, lon: 76.9700, type: 'PO', state: 'Kerala', district: 'Thiruvananthapuram', city: 'Kowdiar' },
        { id: 'PER_SO', name: 'Peroorkada SO', lat: 8.5400, lon: 76.9800, type: 'PO', state: 'Kerala', district: 'Thiruvananthapuram', city: 'Peroorkada' },

        // Guwahati (Assam) - NE Hub
        { id: 'GHY_GPO', name: 'Guwahati GPO', lat: 26.1158, lon: 91.7086, type: 'PO', state: 'Assam', district: 'Kamrup', city: 'Guwahati' },
        { id: 'PAL_BAZ_SO', name: 'Paltan Bazar SO', lat: 26.1700, lon: 91.7500, type: 'PO', state: 'Assam', district: 'Kamrup', city: 'Paltan Bazar' },
        { id: 'DIS_PUR_SO', name: 'Dispur SO', lat: 26.1400, lon: 91.7900, type: 'PO', state: 'Assam', district: 'Kamrup', city: 'Dispur' },
        { id: 'FAN_BAZ_SO', name: 'Fancy Bazar SO', lat: 26.1800, lon: 91.7300, type: 'PO', state: 'Assam', district: 'Kamrup', city: 'Fancy Bazar' },



        // --- PHASE 9: NATIONAL DEEPENING (Batch 4: Major Tier-2) ---
        // Coimbatore (Tamil Nadu)
        { id: 'CBE_HO', name: 'Coimbatore HO', lat: 11.0168, lon: 76.9558, type: 'PO', state: 'Tamil Nadu', district: 'Coimbatore', city: 'Coimbatore' },
        { id: 'GAN_PUR_SO', name: 'Gandhipuram SO', lat: 11.0200, lon: 76.9600, type: 'PO', state: 'Tamil Nadu', district: 'Coimbatore', city: 'Gandhipuram' },
        { id: 'PEE_MED_SO', name: 'Peelamedu SO', lat: 11.0300, lon: 77.0100, type: 'PO', state: 'Tamil Nadu', district: 'Coimbatore', city: 'Peelamedu' },
        { id: 'RSP_URM_SO', name: 'R.S. Puram SO', lat: 11.0000, lon: 76.9400, type: 'PO', state: 'Tamil Nadu', district: 'Coimbatore', city: 'R.S. Puram' },

        // Visakhapatnam (Andhra Pradesh)
        { id: 'VTZ', name: 'Visakhapatnam ICH', lat: 17.6868, lon: 83.2185, type: 'ICH', state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Visakhapatnam' },
        { id: 'VIZ_HO', name: 'Visakhapatnam HO', lat: 17.6868, lon: 83.2185, type: 'PO', state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Visakhapatnam' },
        { id: 'DWA_NGR_SO', name: 'Dwaraka Nagar SO', lat: 17.7200, lon: 83.3000, type: 'PO', state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Dwaraka Nagar' },
        { id: 'MVP_COL_SO', name: 'MVP Colony SO', lat: 17.7300, lon: 83.3400, type: 'PO', state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'MVP Colony' },
        { id: 'GAJ_WAK_SO', name: 'Gajuwaka SO', lat: 17.6900, lon: 83.2000, type: 'PO', state: 'Andhra Pradesh', district: 'Visakhapatnam', city: 'Gajuwaka' },

        // Varanasi (Uttar Pradesh)
        { id: 'VNS_HO', name: 'Varanasi HO', lat: 25.3176, lon: 82.9739, type: 'PO', state: 'Uttar Pradesh', district: 'Varanasi', city: 'Varanasi' },
        { id: 'LAN_KA_SO', name: 'Lanka SO', lat: 25.2800, lon: 82.9900, type: 'PO', state: 'Uttar Pradesh', district: 'Varanasi', city: 'Lanka' },
        { id: 'CAN_TT_SO', name: 'Varanasi Cantt SO', lat: 25.3300, lon: 82.9800, type: 'PO', state: 'Uttar Pradesh', district: 'Varanasi', city: 'Cantt' },
        { id: 'GOD_WLI_SO', name: 'Godowlia SO', lat: 25.3000, lon: 83.0000, type: 'PO', state: 'Uttar Pradesh', district: 'Varanasi', city: 'Godowlia' },

        // Kanpur (Uttar Pradesh)
        { id: 'KNP_HO', name: 'Kanpur HO', lat: 26.4499, lon: 80.3319, type: 'PO', state: 'Uttar Pradesh', district: 'Kanpur', city: 'Kanpur' },
        { id: 'MAL_RD_SO', name: 'Mall Road SO', lat: 26.4600, lon: 80.3500, type: 'PO', state: 'Uttar Pradesh', district: 'Kanpur', city: 'Mall Road' },
        { id: 'SWAR_NGR_SO', name: 'Swaroop Nagar SO', lat: 26.4700, lon: 80.3100, type: 'PO', state: 'Uttar Pradesh', district: 'Kanpur', city: 'Swaroop Nagar' },
        { id: 'KID_WAI_SO', name: 'Kidwai Nagar SO', lat: 26.4200, lon: 80.3300, type: 'PO', state: 'Uttar Pradesh', district: 'Kanpur', city: 'Kidwai Nagar' },

        // International
        { id: 'DXB', name: 'Dubai Int.', lat: 25.2532, lon: 55.3657, type: 'INT', state: 'International', district: 'Dubai', city: 'Dubai' },
        { id: 'LHR', name: 'London Heathrow', lat: 51.4700, lon: -0.4543, type: 'INT', state: 'International', district: 'London', city: 'London' },
        { id: 'JFK', name: 'New York JFK', lat: 40.6413, lon: -73.7781, type: 'INT', state: 'International', district: 'New York', city: 'New York' },
        { id: 'SIN', name: 'Singapore Changi', lat: 1.3644, lon: 103.9915, type: 'INT', state: 'International', district: 'Singapore', city: 'Singapore' },
        { id: 'HND', name: 'Tokyo Haneda', lat: 35.5494, lon: 139.7798, type: 'INT', state: 'International', district: 'Tokyo', city: 'Tokyo' },
        { id: 'SYD', name: 'Sydney Kingsford', lat: -33.9399, lon: 151.1753, type: 'INT', state: 'International', district: 'Sydney', city: 'Sydney' }
    ];

    // --- CONNECTIONS ---
    const CONNECTIONS = [
        // --- AIR BACKBONE (Metro to Metro) ---
        { from: 'DEL', to: 'BOM', mode: 'air', distance: 1148, duration: 120, reliability: 0.95, cost: 50, maxCapacity: 500, currentLoad: 0 },
        { from: 'BOM', to: 'DEL', mode: 'air', distance: 1148, duration: 120, reliability: 0.95, cost: 50, maxCapacity: 500, currentLoad: 0 },
        { from: 'DEL', to: 'CCU', mode: 'air', distance: 1305, duration: 135, reliability: 0.92, cost: 45, maxCapacity: 400, currentLoad: 0 },
        { from: 'CCU', to: 'DEL', mode: 'air', distance: 1305, duration: 135, reliability: 0.92, cost: 45, maxCapacity: 400, currentLoad: 0 },
        { from: 'DEL', to: 'MAA', mode: 'air', distance: 1760, duration: 170, reliability: 0.94, cost: 60, maxCapacity: 400, currentLoad: 0 },
        { from: 'MAA', to: 'DEL', mode: 'air', distance: 1760, duration: 170, reliability: 0.94, cost: 60, maxCapacity: 400, currentLoad: 0 },
        { from: 'BOM', to: 'CCU', mode: 'air', distance: 1654, duration: 150, reliability: 0.93, cost: 55, maxCapacity: 450, currentLoad: 0 },
        { from: 'CCU', to: 'BOM', mode: 'air', distance: 1654, duration: 150, reliability: 0.93, cost: 55, maxCapacity: 450, currentLoad: 0 },
        { from: 'BOM', to: 'MAA', mode: 'air', distance: 1028, duration: 110, reliability: 0.96, cost: 40, maxCapacity: 450, currentLoad: 0 },
        { from: 'MAA', to: 'BOM', mode: 'air', distance: 1028, duration: 110, reliability: 0.96, cost: 40, maxCapacity: 450, currentLoad: 0 },
        { from: 'CCU', to: 'MAA', mode: 'air', distance: 1366, duration: 135, reliability: 0.94, cost: 50, maxCapacity: 400, currentLoad: 0 },
        { from: 'MAA', to: 'CCU', mode: 'air', distance: 1366, duration: 135, reliability: 0.94, cost: 50, maxCapacity: 400, currentLoad: 0 },
        { from: 'BLR', to: 'DEL', mode: 'air', distance: 1740, duration: 165, reliability: 0.95, cost: 60, maxCapacity: 500, currentLoad: 0 },
        { from: 'DEL', to: 'BLR', mode: 'air', distance: 1740, duration: 165, reliability: 0.95, cost: 60, maxCapacity: 500, currentLoad: 0 },
        { from: 'BLR', to: 'BOM', mode: 'air', distance: 845, duration: 90, reliability: 0.97, cost: 35, maxCapacity: 500, currentLoad: 0 },
        { from: 'BOM', to: 'BLR', mode: 'air', distance: 845, duration: 90, reliability: 0.97, cost: 35, maxCapacity: 500, currentLoad: 0 },
        { from: 'HYD', to: 'DEL', mode: 'air', distance: 1253, duration: 130, reliability: 0.95, cost: 50, maxCapacity: 400, currentLoad: 0 },
        { from: 'DEL', to: 'HYD', mode: 'air', distance: 1253, duration: 130, reliability: 0.95, cost: 50, maxCapacity: 400, currentLoad: 0 },
        { from: 'HYD', to: 'BOM', mode: 'air', distance: 620, duration: 80, reliability: 0.96, cost: 30, maxCapacity: 400, currentLoad: 0 },
        { from: 'BOM', to: 'HYD', mode: 'air', distance: 620, duration: 80, reliability: 0.96, cost: 30, maxCapacity: 400, currentLoad: 0 },
        { from: 'BLR', to: 'CCU', mode: 'air', distance: 1560, duration: 150, reliability: 0.94, cost: 55, maxCapacity: 400, currentLoad: 0 },
        { from: 'CCU', to: 'BLR', mode: 'air', distance: 1560, duration: 150, reliability: 0.94, cost: 55, maxCapacity: 400, currentLoad: 0 },

        // --- NEW AIR CONNECTIONS ---
        { from: 'COK', to: 'BLR', mode: 'air', distance: 360, duration: 60, reliability: 0.95, cost: 20, maxCapacity: 300, currentLoad: 0 },
        { from: 'BLR', to: 'COK', mode: 'air', distance: 360, duration: 60, reliability: 0.95, cost: 20, maxCapacity: 300, currentLoad: 0 },
        { from: 'COK', to: 'BOM', mode: 'air', distance: 1060, duration: 110, reliability: 0.94, cost: 45, maxCapacity: 300, currentLoad: 0 },
        { from: 'BOM', to: 'COK', mode: 'air', distance: 1060, duration: 110, reliability: 0.94, cost: 45, maxCapacity: 300, currentLoad: 0 },
        { from: 'AMD', to: 'DEL', mode: 'air', distance: 750, duration: 90, reliability: 0.96, cost: 35, maxCapacity: 350, currentLoad: 0 },
        { from: 'DEL', to: 'AMD', mode: 'air', distance: 750, duration: 90, reliability: 0.96, cost: 35, maxCapacity: 350, currentLoad: 0 },
        { from: 'AMD', to: 'BOM', mode: 'air', distance: 440, duration: 60, reliability: 0.97, cost: 25, maxCapacity: 350, currentLoad: 0 },
        { from: 'BOM', to: 'AMD', mode: 'air', distance: 440, duration: 60, reliability: 0.97, cost: 25, maxCapacity: 350, currentLoad: 0 },
        { from: 'JAI', to: 'DEL', mode: 'air', distance: 240, duration: 45, reliability: 0.98, cost: 20, maxCapacity: 200, currentLoad: 0 },
        { from: 'DEL', to: 'JAI', mode: 'air', distance: 240, duration: 45, reliability: 0.98, cost: 20, maxCapacity: 200, currentLoad: 0 },
        { from: 'LKO', to: 'DEL', mode: 'air', distance: 420, duration: 60, reliability: 0.96, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'LKO', mode: 'air', distance: 420, duration: 60, reliability: 0.96, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAT', to: 'CCU', mode: 'air', distance: 470, duration: 60, reliability: 0.95, cost: 25, maxCapacity: 250, currentLoad: 0 },
        { from: 'CCU', to: 'PAT', mode: 'air', distance: 470, duration: 60, reliability: 0.95, cost: 25, maxCapacity: 250, currentLoad: 0 },
        { from: 'GHS', to: 'CCU', mode: 'air', distance: 520, duration: 75, reliability: 0.92, cost: 30, maxCapacity: 250, currentLoad: 0 },
        { from: 'CCU', to: 'GHS', mode: 'air', distance: 520, duration: 75, reliability: 0.92, cost: 30, maxCapacity: 250, currentLoad: 0 },
        { from: 'GOA', to: 'BOM', mode: 'air', distance: 430, duration: 60, reliability: 0.97, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'BOM', to: 'GOA', mode: 'air', distance: 430, duration: 60, reliability: 0.97, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'TRV', to: 'BLR', mode: 'air', distance: 500, duration: 70, reliability: 0.96, cost: 30, maxCapacity: 250, currentLoad: 0 },
        { from: 'BLR', to: 'TRV', mode: 'air', distance: 500, duration: 70, reliability: 0.96, cost: 30, maxCapacity: 250, currentLoad: 0 },
        { from: 'RPR', to: 'NAG', mode: 'air', distance: 280, duration: 50, reliability: 0.95, cost: 20, maxCapacity: 200, currentLoad: 0 },
        { from: 'NAG', to: 'RPR', mode: 'air', distance: 280, duration: 50, reliability: 0.95, cost: 20, maxCapacity: 200, currentLoad: 0 },
        { from: 'JAI', to: 'BOM', mode: 'air', distance: 900, duration: 110, reliability: 0.96, cost: 40, maxCapacity: 300, currentLoad: 0 },
        { from: 'BOM', to: 'JAI', mode: 'air', distance: 900, duration: 110, reliability: 0.96, cost: 40, maxCapacity: 300, currentLoad: 0 },
        { from: 'VNS', to: 'DEL', mode: 'air', distance: 680, duration: 80, reliability: 0.95, cost: 30, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'VNS', mode: 'air', distance: 680, duration: 80, reliability: 0.95, cost: 30, maxCapacity: 300, currentLoad: 0 },
        // --- MISSING BACKBONE AIR LINKS (Fix for Disconnected Graph) ---
        // Bhubaneswar (BBS)
        { from: 'BBS', to: 'DEL', mode: 'air', distance: 1270, duration: 130, reliability: 0.95, cost: 50, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'BBS', mode: 'air', distance: 1270, duration: 130, reliability: 0.95, cost: 50, maxCapacity: 300, currentLoad: 0 },
        { from: 'BBS', to: 'CCU', mode: 'air', distance: 380, duration: 55, reliability: 0.96, cost: 25, maxCapacity: 400, currentLoad: 0 },
        { from: 'CCU', to: 'BBS', mode: 'air', distance: 380, duration: 55, reliability: 0.96, cost: 25, maxCapacity: 400, currentLoad: 0 },
        { from: 'BBS', to: 'MAA', mode: 'air', distance: 1000, duration: 105, reliability: 0.95, cost: 40, maxCapacity: 350, currentLoad: 0 },
        { from: 'MAA', to: 'BBS', mode: 'air', distance: 1000, duration: 105, reliability: 0.95, cost: 40, maxCapacity: 350, currentLoad: 0 },

        // Ranchi (RNC) & Raipur (RPR)
        { from: 'RNC', to: 'DEL', mode: 'air', distance: 1000, duration: 110, reliability: 0.94, cost: 45, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'RNC', mode: 'air', distance: 1000, duration: 110, reliability: 0.94, cost: 45, maxCapacity: 300, currentLoad: 0 },
        { from: 'RNC', to: 'CCU', mode: 'air', distance: 320, duration: 50, reliability: 0.95, cost: 20, maxCapacity: 300, currentLoad: 0 },
        { from: 'CCU', to: 'RNC', mode: 'air', distance: 320, duration: 50, reliability: 0.95, cost: 20, maxCapacity: 300, currentLoad: 0 },
        { from: 'RPR', to: 'DEL', mode: 'air', distance: 950, duration: 110, reliability: 0.94, cost: 40, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'RPR', mode: 'air', distance: 950, duration: 110, reliability: 0.94, cost: 40, maxCapacity: 300, currentLoad: 0 },

        // Chandigarh (IXC) & Dehradun (DED)
        { from: 'IXC', to: 'DEL', mode: 'air', distance: 240, duration: 45, reliability: 0.98, cost: 25, maxCapacity: 400, currentLoad: 0 },
        { from: 'DEL', to: 'IXC', mode: 'air', distance: 240, duration: 45, reliability: 0.98, cost: 25, maxCapacity: 400, currentLoad: 0 },
        { from: 'DED', to: 'DEL', mode: 'air', distance: 210, duration: 40, reliability: 0.95, cost: 25, maxCapacity: 200, currentLoad: 0 },
        { from: 'DEL', to: 'DED', mode: 'air', distance: 210, duration: 40, reliability: 0.95, cost: 25, maxCapacity: 200, currentLoad: 0 },

        // Vijayawada (VJA) & Indore/Bhopal
        { from: 'VJA', to: 'HYD', mode: 'air', distance: 250, duration: 45, reliability: 0.97, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'HYD', to: 'VJA', mode: 'air', distance: 250, duration: 45, reliability: 0.97, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'IND', to: 'DEL', mode: 'air', distance: 660, duration: 80, reliability: 0.96, cost: 35, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'IND', mode: 'air', distance: 660, duration: 80, reliability: 0.96, cost: 35, maxCapacity: 300, currentLoad: 0 },
        { from: 'IND', to: 'BOM', mode: 'air', distance: 510, duration: 65, reliability: 0.96, cost: 30, maxCapacity: 350, currentLoad: 0 },
        { from: 'BOM', to: 'IND', mode: 'air', distance: 510, duration: 65, reliability: 0.96, cost: 30, maxCapacity: 350, currentLoad: 0 },
        { from: 'BHO', to: 'DEL', mode: 'air', distance: 600, duration: 75, reliability: 0.96, cost: 35, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEL', to: 'BHO', mode: 'air', distance: 600, duration: 75, reliability: 0.96, cost: 35, maxCapacity: 300, currentLoad: 0 },

        // --- RAIL ROUTES (Backbone + Expanded) ---
        { from: 'DEL', to: 'BOM', mode: 'rail', distance: 1384, duration: 960, reliability: 0.85, cost: 15, maxCapacity: 2000, currentLoad: 0 },
        { from: 'BOM', to: 'DEL', mode: 'rail', distance: 1384, duration: 960, reliability: 0.85, cost: 15, maxCapacity: 2000, currentLoad: 0 },
        { from: 'DEL', to: 'CCU', mode: 'rail', distance: 1447, duration: 1020, reliability: 0.82, cost: 15, maxCapacity: 1800, currentLoad: 0 },
        { from: 'CCU', to: 'DEL', mode: 'rail', distance: 1447, duration: 1020, reliability: 0.82, cost: 15, maxCapacity: 1800, currentLoad: 0 },
        { from: 'BOM', to: 'MAA', mode: 'rail', distance: 1278, duration: 1320, reliability: 0.88, cost: 12, maxCapacity: 1500, currentLoad: 0 },
        { from: 'MAA', to: 'BOM', mode: 'rail', distance: 1278, duration: 1320, reliability: 0.88, cost: 12, maxCapacity: 1500, currentLoad: 0 },

        // North
        { from: 'DEL', to: 'LKO', mode: 'rail', distance: 500, duration: 300, reliability: 0.90, cost: 8, maxCapacity: 1000, currentLoad: 0 },
        { from: 'LKO', to: 'DEL', mode: 'rail', distance: 500, duration: 300, reliability: 0.90, cost: 8, maxCapacity: 1000, currentLoad: 0 },
        { from: 'LKO', to: 'CNB', mode: 'rail', distance: 80, duration: 90, reliability: 0.95, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'CNB', to: 'LKO', mode: 'rail', distance: 80, duration: 90, reliability: 0.95, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'CNB', to: 'PRJ', mode: 'rail', distance: 200, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 1000, currentLoad: 0 }, // Prayagraj
        { from: 'PRJ', to: 'VNS', mode: 'rail', distance: 120, duration: 120, reliability: 0.92, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'VNS', to: 'PAT', mode: 'rail', distance: 250, duration: 200, reliability: 0.88, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'LKO', to: 'GKP', mode: 'rail', distance: 270, duration: 240, reliability: 0.88, cost: 5, maxCapacity: 800, currentLoad: 0 },
        { from: 'DEL', to: 'MRT', mode: 'rail', distance: 70, duration: 60, reliability: 0.98, cost: 2, maxCapacity: 1500, currentLoad: 0 },
        { from: 'MRT', to: 'DED', mode: 'rail', distance: 170, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'DEL', to: 'BLY', mode: 'rail', distance: 250, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 900, currentLoad: 0 },
        { from: 'BLY', to: 'LKO', mode: 'rail', distance: 250, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 900, currentLoad: 0 },

        // West
        { from: 'DEL', to: 'JAI', mode: 'rail', distance: 280, duration: 240, reliability: 0.92, cost: 5, maxCapacity: 1200, currentLoad: 0 },
        { from: 'JAI', to: 'JOD', mode: 'rail', distance: 330, duration: 300, reliability: 0.90, cost: 6, maxCapacity: 800, currentLoad: 0 },
        { from: 'JAI', to: 'UDR', mode: 'rail', distance: 400, duration: 360, reliability: 0.89, cost: 7, maxCapacity: 800, currentLoad: 0 },
        { from: 'UDR', to: 'AMD', mode: 'rail', distance: 260, duration: 240, reliability: 0.91, cost: 5, maxCapacity: 800, currentLoad: 0 },

        // Central
        { from: 'DEL', to: 'GWL', mode: 'rail', distance: 310, duration: 240, reliability: 0.94, cost: 6, maxCapacity: 1200, currentLoad: 0 },
        { from: 'GWL', to: 'JHS', mode: 'rail', distance: 100, duration: 90, reliability: 0.95, cost: 3, maxCapacity: 1200, currentLoad: 0 },
        { from: 'JHS', to: 'BHO', mode: 'rail', distance: 290, duration: 240, reliability: 0.92, cost: 6, maxCapacity: 1200, currentLoad: 0 },
        { from: 'BHO', to: 'IND', mode: 'rail', distance: 200, duration: 180, reliability: 0.92, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'JHS', to: 'CNB', mode: 'rail', distance: 220, duration: 200, reliability: 0.90, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'BHO', to: 'JBP', mode: 'rail', distance: 300, duration: 300, reliability: 0.89, cost: 6, maxCapacity: 900, currentLoad: 0 },
        { from: 'JBP', to: 'PRJ', mode: 'rail', distance: 360, duration: 360, reliability: 0.88, cost: 7, maxCapacity: 900, currentLoad: 0 },

        // Maharashtra / South
        { from: 'BOM', to: 'NAS', mode: 'rail', distance: 170, duration: 150, reliability: 0.94, cost: 4, maxCapacity: 1500, currentLoad: 0 },
        { from: 'NAS', to: 'AUR', mode: 'rail', distance: 210, duration: 180, reliability: 0.92, cost: 5, maxCapacity: 1200, currentLoad: 0 },
        { from: 'BOM', to: 'PUN', mode: 'rail', distance: 150, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 1500, currentLoad: 0 },
        { from: 'PUN', to: 'SOL', mode: 'rail', distance: 240, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'SOL', to: 'HYD', mode: 'rail', distance: 300, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 1000, currentLoad: 0 },
        { from: 'PUN', to: 'KOL', mode: 'rail', distance: 230, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'KOL', to: 'BGM', mode: 'rail', distance: 100, duration: 120, reliability: 0.92, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'BGM', to: 'HUBL', mode: 'rail', distance: 100, duration: 120, reliability: 0.92, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'HUBL', to: 'DAV', mode: 'rail', distance: 140, duration: 150, reliability: 0.91, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'DAV', to: 'BLR', mode: 'rail', distance: 260, duration: 240, reliability: 0.92, cost: 6, maxCapacity: 1200, currentLoad: 0 },

        // South Deep
        { from: 'MAA', to: 'VEL', mode: 'rail', distance: 140, duration: 120, reliability: 0.95, cost: 3, maxCapacity: 1200, currentLoad: 0 },
        { from: 'VEL', to: 'SLM', mode: 'rail', distance: 200, duration: 180, reliability: 0.92, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'SLM', to: 'CJB', mode: 'rail', distance: 170, duration: 160, reliability: 0.92, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'MAA', to: 'TNJ', mode: 'rail', distance: 350, duration: 300, reliability: 0.90, cost: 7, maxCapacity: 1000, currentLoad: 0 },
        { from: 'TNJ', to: 'TRI', mode: 'rail', distance: 60, duration: 50, reliability: 0.95, cost: 2, maxCapacity: 1000, currentLoad: 0 },
        { from: 'TRI', to: 'IXM', mode: 'rail', distance: 130, duration: 100, reliability: 0.93, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'IXM', to: 'TNV', mode: 'rail', distance: 160, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'TNV', to: 'TRV', mode: 'rail', distance: 150, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'COK', to: 'TCR', mode: 'rail', distance: 75, duration: 60, reliability: 0.95, cost: 2, maxCapacity: 1000, currentLoad: 0 },
        { from: 'TCR', to: 'CAL', mode: 'rail', distance: 120, duration: 120, reliability: 0.92, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'CAL', to: 'MANG', mode: 'rail', distance: 180, duration: 200, reliability: 0.90, cost: 5, maxCapacity: 800, currentLoad: 0 },

        // East
        { from: 'PAT', to: 'GAYA', mode: 'rail', distance: 100, duration: 90, reliability: 0.93, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'GAYA', to: 'RNC', mode: 'rail', distance: 250, duration: 240, reliability: 0.85, cost: 5, maxCapacity: 800, currentLoad: 0 },
        { from: 'PAT', to: 'BJU', mode: 'rail', distance: 120, duration: 150, reliability: 0.90, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'BJU', to: 'GHS', mode: 'rail', distance: 400, duration: 480, reliability: 0.85, cost: 8, maxCapacity: 800, currentLoad: 0 },

        // Gujarat
        { from: 'AMD', to: 'BRD', mode: 'rail', distance: 110, duration: 90, reliability: 0.95, cost: 3, maxCapacity: 1200, currentLoad: 0 },
        { from: 'BRD', to: 'SUR', mode: 'rail', distance: 130, duration: 120, reliability: 0.94, cost: 3, maxCapacity: 1200, currentLoad: 0 },
        { from: 'SUR', to: 'BOM', mode: 'rail', distance: 260, duration: 240, reliability: 0.92, cost: 6, maxCapacity: 1500, currentLoad: 0 },
        { from: 'AMD', to: 'RAJ', mode: 'rail', distance: 220, duration: 240, reliability: 0.92, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'RAJ', to: 'BHJ', mode: 'rail', distance: 230, duration: 240, reliability: 0.88, cost: 5, maxCapacity: 800, currentLoad: 0 },
        { from: 'BHJ', to: 'RAJ', mode: 'rail', distance: 230, duration: 240, reliability: 0.88, cost: 5, maxCapacity: 800, currentLoad: 0 },

        // Punjab
        { from: 'IXC', to: 'UMB', mode: 'rail', distance: 45, duration: 40, reliability: 0.98, cost: 2, maxCapacity: 1200, currentLoad: 0 },
        { from: 'UMB', to: 'PTA', mode: 'rail', distance: 55, duration: 50, reliability: 0.97, cost: 2, maxCapacity: 1000, currentLoad: 0 },
        { from: 'PTA', to: 'LB', mode: 'rail', distance: 100, duration: 90, reliability: 0.95, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'LB', to: 'ASR', mode: 'rail', distance: 140, duration: 150, reliability: 0.92, cost: 5, maxCapacity: 1000, currentLoad: 0 },

        // --- PHASE 3 LINE HAUL (Rail/Road) ---
        // Odisha
        { from: 'BBS', to: 'CTC', mode: 'rail', distance: 25, duration: 30, reliability: 0.98, cost: 1, maxCapacity: 1500, currentLoad: 0 },
        { from: 'CTC', to: 'BBS', mode: 'rail', distance: 25, duration: 30, reliability: 0.98, cost: 1, maxCapacity: 1500, currentLoad: 0 },
        { from: 'CTC', to: 'SBP', mode: 'rail', distance: 280, duration: 300, reliability: 0.90, cost: 5, maxCapacity: 800, currentLoad: 0 },
        { from: 'SBP', to: 'ROU', mode: 'rail', distance: 160, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'ROU', to: 'RNC', mode: 'rail', distance: 170, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 800, currentLoad: 0 }, // Link to Ranchi

        // West Bengal / Jharkhand
        { from: 'CCU', to: 'KGP', mode: 'rail', distance: 115, duration: 120, reliability: 0.95, cost: 3, maxCapacity: 1500, currentLoad: 0 },
        { from: 'KGP', to: 'JMS', mode: 'rail', distance: 135, duration: 120, reliability: 0.94, cost: 3, maxCapacity: 1200, currentLoad: 0 },
        { from: 'JMS', to: 'RNC', mode: 'rail', distance: 130, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'CCU', to: 'ASN', mode: 'rail', distance: 210, duration: 180, reliability: 0.93, cost: 5, maxCapacity: 1200, currentLoad: 0 },
        { from: 'ASN', to: 'DHN', mode: 'rail', distance: 60, duration: 60, reliability: 0.95, cost: 2, maxCapacity: 1200, currentLoad: 0 },
        { from: 'DHN', to: 'GAYA', mode: 'rail', distance: 200, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 1000, currentLoad: 0 },
        { from: 'CCU', to: 'SIL', mode: 'rail', distance: 580, duration: 600, reliability: 0.88, cost: 8, maxCapacity: 1000, currentLoad: 0 },
        { from: 'ASN', to: 'DGP', mode: 'rail', distance: 40, duration: 45, reliability: 0.95, cost: 2, maxCapacity: 1000, currentLoad: 0 }, // Corrected Typo
        { from: 'DGP', to: 'ASN', mode: 'rail', distance: 40, duration: 45, reliability: 0.95, cost: 2, maxCapacity: 1000, currentLoad: 0 },

        // Assam
        { from: 'GHS', to: 'DIB', mode: 'rail', distance: 440, duration: 600, reliability: 0.85, cost: 10, maxCapacity: 500, currentLoad: 0 },
        { from: 'GHS', to: 'SCL', mode: 'rail', distance: 300, duration: 480, reliability: 0.80, cost: 8, maxCapacity: 500, currentLoad: 0 }, // Hill section
        { from: 'SCL', to: 'GHS', mode: 'rail', distance: 300, duration: 480, reliability: 0.80, cost: 8, maxCapacity: 500, currentLoad: 0 },
        { from: 'DIB', to: 'GHS', mode: 'rail', distance: 440, duration: 600, reliability: 0.85, cost: 10, maxCapacity: 500, currentLoad: 0 },

        // Chhattisgarh
        { from: 'RPR', to: 'BSP', mode: 'rail', distance: 110, duration: 100, reliability: 0.95, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'RPR', to: 'DURG', mode: 'rail', distance: 40, duration: 45, reliability: 0.98, cost: 2, maxCapacity: 1200, currentLoad: 0 },
        { from: 'DURG', to: 'RPR', mode: 'rail', distance: 40, duration: 45, reliability: 0.98, cost: 2, maxCapacity: 1200, currentLoad: 0 },
        { from: 'BSP', to: 'ROU', mode: 'rail', distance: 300, duration: 300, reliability: 0.90, cost: 6, maxCapacity: 800, currentLoad: 0 }, // Link CG to Odisha

        // Uttarakhand / Himachal
        { from: 'DED', to: 'HW', mode: 'road', distance: 50, duration: 60, reliability: 0.95, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'HW', to: 'DED', mode: 'road', distance: 50, duration: 60, reliability: 0.95, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'DED', to: 'SML', mode: 'road', distance: 230, duration: 360, reliability: 0.85, cost: 8, maxCapacity: 200, currentLoad: 0 }, // Mountains
        { from: 'IXC', to: 'SML', mode: 'road', distance: 115, duration: 180, reliability: 0.88, cost: 5, maxCapacity: 200, currentLoad: 0 },
        { from: 'SML', to: 'IXC', mode: 'road', distance: 115, duration: 180, reliability: 0.88, cost: 5, maxCapacity: 200, currentLoad: 0 },
        { from: 'BLY', to: 'HLD', mode: 'road', distance: 100, duration: 120, reliability: 0.92, cost: 4, maxCapacity: 200, currentLoad: 0 },
        { from: 'HLD', to: 'BLY', mode: 'road', distance: 100, duration: 120, reliability: 0.92, cost: 4, maxCapacity: 200, currentLoad: 0 },

        // --- ROAD ROUTES (Last Mile, Connectivity) ---
        { from: 'DEL', to: 'AMD', mode: 'road', distance: 940, duration: 900, reliability: 0.80, cost: 20, maxCapacity: 300, currentLoad: 0 },
        { from: 'AMD', to: 'RAJ', mode: 'road', distance: 220, duration: 240, reliability: 0.90, cost: 6, maxCapacity: 200, currentLoad: 0 },
        { from: 'RAJ', to: 'AMD', mode: 'road', distance: 220, duration: 240, reliability: 0.90, cost: 6, maxCapacity: 200, currentLoad: 0 },
        { from: 'KOTA', to: 'JAI', mode: 'road', distance: 250, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'JAI', to: 'KOTA', mode: 'road', distance: 250, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'KOTA', to: 'UDR', mode: 'road', distance: 280, duration: 320, reliability: 0.85, cost: 7, maxCapacity: 500, currentLoad: 0 },
        { from: 'UDR', to: 'KOTA', mode: 'road', distance: 280, duration: 320, reliability: 0.85, cost: 7, maxCapacity: 500, currentLoad: 0 },
        { from: 'AMD', to: 'SUR', mode: 'road', distance: 270, duration: 280, reliability: 0.88, cost: 7, maxCapacity: 300, currentLoad: 0 },
        { from: 'SUR', to: 'BOM', mode: 'road', distance: 280, duration: 300, reliability: 0.85, cost: 8, maxCapacity: 300, currentLoad: 0 },
        { from: 'BOM', to: 'PUN', mode: 'road', distance: 150, duration: 180, reliability: 0.88, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'PUN', to: 'HYD', mode: 'road', distance: 560, duration: 660, reliability: 0.82, cost: 15, maxCapacity: 300, currentLoad: 0 },
        { from: 'PUN', to: 'GOA', mode: 'road', distance: 450, duration: 540, reliability: 0.85, cost: 12, maxCapacity: 200, currentLoad: 0 },
        { from: 'HYD', to: 'BLR', mode: 'road', distance: 570, duration: 540, reliability: 0.90, cost: 14, maxCapacity: 400, currentLoad: 0 },
        { from: 'BLR', to: 'MAA', mode: 'road', distance: 350, duration: 360, reliability: 0.92, cost: 10, maxCapacity: 400, currentLoad: 0 },
        { from: 'MAA', to: 'COK', mode: 'road', distance: 690, duration: 720, reliability: 0.85, cost: 18, maxCapacity: 250, currentLoad: 0 },
        { from: 'BLR', to: 'MYS', mode: 'road', distance: 150, duration: 180, reliability: 0.95, cost: 5, maxCapacity: 200, currentLoad: 0 },
        { from: 'IXC', to: 'DED', mode: 'road', distance: 170, duration: 240, reliability: 0.75, cost: 6, maxCapacity: 150, currentLoad: 0 },
        { from: 'IXC', to: 'DEL', mode: 'road', distance: 250, duration: 300, reliability: 0.90, cost: 8, maxCapacity: 300, currentLoad: 0 },
        { from: 'IXC', to: 'LB', mode: 'road', distance: 100, duration: 120, reliability: 0.92, cost: 4, maxCapacity: 200, currentLoad: 0 },
        { from: 'LB', to: 'ASR', mode: 'road', distance: 140, duration: 160, reliability: 0.90, cost: 5, maxCapacity: 200, currentLoad: 0 },
        { from: 'ASR', to: 'LB', mode: 'road', distance: 140, duration: 160, reliability: 0.90, cost: 5, maxCapacity: 200, currentLoad: 0 },
        { from: 'IND', to: 'BHO', mode: 'road', distance: 200, duration: 240, reliability: 0.88, cost: 6, maxCapacity: 200, currentLoad: 0 },
        { from: 'MANG', to: 'HUBL', mode: 'road', distance: 360, duration: 420, reliability: 0.70, cost: 12, maxCapacity: 200, currentLoad: 0 }, // Ghat section
        { from: 'HUBL', to: 'GOA', mode: 'road', distance: 150, duration: 240, reliability: 0.75, cost: 8, maxCapacity: 200, currentLoad: 0 },
        { from: 'MANG', to: 'COK', mode: 'road', distance: 420, duration: 480, reliability: 0.80, cost: 10, maxCapacity: 300, currentLoad: 0 },
        { from: 'KMN', to: 'WAR', mode: 'road', distance: 60, duration: 80, reliability: 0.90, cost: 3, maxCapacity: 200, currentLoad: 0 },
        { from: 'WAR', to: 'HYD', mode: 'road', distance: 150, duration: 180, reliability: 0.92, cost: 5, maxCapacity: 300, currentLoad: 0 },

        // --- WATER ROUTES (Very Slow, High Capacity) ---
        { from: 'MAA', to: 'CCU', mode: 'water', distance: 1400, duration: 2880, reliability: 0.98, cost: 5, maxCapacity: 5000, currentLoad: 0 }, // 2 days
        { from: 'CCU', to: 'MAA', mode: 'water', distance: 1400, duration: 2880, reliability: 0.98, cost: 5, maxCapacity: 5000, currentLoad: 0 },
        { from: 'BOM', to: 'COK', mode: 'water', distance: 1200, duration: 2160, reliability: 0.99, cost: 5, maxCapacity: 5000, currentLoad: 0 },
        { from: 'COK', to: 'BOM', mode: 'water', distance: 1200, duration: 2160, reliability: 0.99, cost: 5, maxCapacity: 5000, currentLoad: 0 },
        { from: 'CCU', to: 'VTZ', mode: 'water', distance: 800, duration: 1440, reliability: 0.98, cost: 4, maxCapacity: 5000, currentLoad: 0 },
        { from: 'VTZ', to: 'MAA', mode: 'water', distance: 600, duration: 1200, reliability: 0.98, cost: 4, maxCapacity: 5000, currentLoad: 0 },
        { from: 'COK', to: 'MANG', mode: 'water', distance: 350, duration: 600, reliability: 0.95, cost: 3, maxCapacity: 5000, currentLoad: 0 },

        { from: 'VTZ', to: 'VJA', mode: 'rail', distance: 350, duration: 360, reliability: 0.95, cost: 8, maxCapacity: 1000, currentLoad: 0 },
        { from: 'VJA', to: 'VTZ', mode: 'rail', distance: 350, duration: 360, reliability: 0.95, cost: 8, maxCapacity: 1000, currentLoad: 0 },
        { from: 'VTZ', to: 'BBS', mode: 'rail', distance: 440, duration: 480, reliability: 0.92, cost: 10, maxCapacity: 800, currentLoad: 0 },
        { from: 'BBS', to: 'VTZ', mode: 'rail', distance: 440, duration: 480, reliability: 0.92, cost: 10, maxCapacity: 800, currentLoad: 0 },

        // --- PHASE 4 CONNECTIONS (North/West/South) ---
        // J&K
        { from: 'IXC', to: 'IXJ', mode: 'air', distance: 280, duration: 50, reliability: 0.92, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'IXJ', to: 'IXC', mode: 'air', distance: 280, duration: 50, reliability: 0.92, cost: 25, maxCapacity: 300, currentLoad: 0 },
        { from: 'IXJ', to: 'SXR', mode: 'air', distance: 150, duration: 40, reliability: 0.90, cost: 20, maxCapacity: 200, currentLoad: 0 },
        { from: 'SXR', to: 'IXJ', mode: 'air', distance: 150, duration: 40, reliability: 0.90, cost: 20, maxCapacity: 200, currentLoad: 0 },
        { from: 'PTA', to: 'IXJ', mode: 'rail', distance: 250, duration: 300, reliability: 0.88, cost: 5, maxCapacity: 800, currentLoad: 0 },
        { from: 'IXJ', to: 'SXR', mode: 'road', distance: 260, duration: 480, reliability: 0.70, cost: 10, maxCapacity: 200, currentLoad: 0 }, // Difficult road

        // Rajasthan Road/Rail
        { from: 'JOD', to: 'JSA', mode: 'rail', distance: 280, duration: 300, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'JOD', to: 'BKB', mode: 'rail', distance: 250, duration: 240, reliability: 0.92, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'JAI', to: 'AJM', mode: 'rail', distance: 135, duration: 120, reliability: 0.95, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'AJM', to: 'UDR', mode: 'rail', distance: 270, duration: 280, reliability: 0.90, cost: 5, maxCapacity: 800, currentLoad: 0 },

        // Gujarat Rail/Road
        { from: 'RAJ', to: 'JAM', mode: 'rail', distance: 90, duration: 80, reliability: 0.95, cost: 2, maxCapacity: 800, currentLoad: 0 },
        { from: 'JAM', to: 'RAJ', mode: 'rail', distance: 90, duration: 80, reliability: 0.95, cost: 2, maxCapacity: 800, currentLoad: 0 },
        { from: 'AMD', to: 'BHV', mode: 'rail', distance: 170, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'BHV', to: 'AMD', mode: 'rail', distance: 170, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 800, currentLoad: 0 },

        // South Rail/Road
        { from: 'SOL', to: 'GBG', mode: 'rail', distance: 110, duration: 120, reliability: 0.92, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'GBG', to: 'HYD', mode: 'rail', distance: 200, duration: 240, reliability: 0.90, cost: 4, maxCapacity: 1000, currentLoad: 0 },
        { from: 'HUBL', to: 'BLY_K', mode: 'rail', distance: 150, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'BLY_K', to: 'HUBL', mode: 'rail', distance: 150, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'SLM', to: 'ERD', mode: 'rail', distance: 60, duration: 50, reliability: 0.96, cost: 2, maxCapacity: 1000, currentLoad: 0 },
        { from: 'ERD', to: 'TUP', mode: 'rail', distance: 50, duration: 45, reliability: 0.96, cost: 2, maxCapacity: 1000, currentLoad: 0 },
        { from: 'TUP', to: 'CJB', mode: 'rail', distance: 50, duration: 45, reliability: 0.96, cost: 2, maxCapacity: 1000, currentLoad: 0 },

        // UP Rail
        { from: 'BLY', to: 'MBD', mode: 'rail', distance: 90, duration: 80, reliability: 0.92, cost: 2, maxCapacity: 1000, currentLoad: 0 },
        { from: 'MBD', to: 'SRE', mode: 'rail', distance: 130, duration: 140, reliability: 0.90, cost: 3, maxCapacity: 1000, currentLoad: 0 },
        { from: 'SRE', to: 'UMB', mode: 'rail', distance: 80, duration: 70, reliability: 0.95, cost: 2, maxCapacity: 1200, currentLoad: 0 }, // Link to Punjab

        // --- PHASE 5 CONNECTIONS (Islands & NE) ---
        // North East Air/Road
        { from: 'GHS', to: 'IXA', mode: 'air', distance: 260, duration: 45, reliability: 0.90, cost: 25, maxCapacity: 200, currentLoad: 0 }, // Guwahati-Agartala
        { from: 'IXA', to: 'GHS', mode: 'air', distance: 260, duration: 45, reliability: 0.90, cost: 25, maxCapacity: 200, currentLoad: 0 },
        { from: 'GHS', to: 'IMF', mode: 'air', distance: 270, duration: 45, reliability: 0.90, cost: 25, maxCapacity: 200, currentLoad: 0 },
        { from: 'IMF', to: 'GHS', mode: 'air', distance: 270, duration: 45, reliability: 0.90, cost: 25, maxCapacity: 200, currentLoad: 0 },
        { from: 'GHS', to: 'DMU', mode: 'rail', distance: 280, duration: 300, reliability: 0.85, cost: 5, maxCapacity: 500, currentLoad: 0 }, // Lumding route
        { from: 'DMU', to: 'GHS', mode: 'rail', distance: 280, duration: 300, reliability: 0.85, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'GHS', to: 'SHL', mode: 'road', distance: 100, duration: 180, reliability: 0.88, cost: 5, maxCapacity: 200, currentLoad: 0 }, // Hilly road
        { from: 'SHL', to: 'GHS', mode: 'road', distance: 100, duration: 180, reliability: 0.88, cost: 5, maxCapacity: 200, currentLoad: 0 },

        // Calcutta side links for NE
        { from: 'CCU', to: 'IXA', mode: 'air', distance: 330, duration: 50, reliability: 0.95, cost: 30, maxCapacity: 300, currentLoad: 0 },
        { from: 'IXA', to: 'CCU', mode: 'air', distance: 330, duration: 50, reliability: 0.95, cost: 30, maxCapacity: 300, currentLoad: 0 },

        // Islands (Ship/Air)
        { from: 'CCU', to: 'IXZ', mode: 'air', distance: 1300, duration: 120, reliability: 0.92, cost: 60, maxCapacity: 300, currentLoad: 0 },
        { from: 'IXZ', to: 'CCU', mode: 'air', distance: 1300, duration: 120, reliability: 0.92, cost: 60, maxCapacity: 300, currentLoad: 0 },
        { from: 'MAA', to: 'IXZ', mode: 'air', distance: 1360, duration: 130, reliability: 0.92, cost: 60, maxCapacity: 300, currentLoad: 0 },
        { from: 'IXZ', to: 'MAA', mode: 'air', distance: 1360, duration: 130, reliability: 0.92, cost: 60, maxCapacity: 300, currentLoad: 0 },
        { from: 'MAA', to: 'IXZ', mode: 'water', distance: 1360, duration: 3600, reliability: 0.98, cost: 15, maxCapacity: 2000, currentLoad: 0 }, // 2.5 days ship
        { from: 'IXZ', to: 'MAA', mode: 'water', distance: 1360, duration: 3600, reliability: 0.98, cost: 15, maxCapacity: 2000, currentLoad: 0 },

        // Andhra/Haryana additional
        { from: 'VJA', to: 'GNT', mode: 'road', distance: 35, duration: 45, reliability: 0.95, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'GNT', to: 'NLR', mode: 'rail', distance: 170, duration: 150, reliability: 0.94, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'NLR', to: 'MAA', mode: 'rail', distance: 170, duration: 150, reliability: 0.94, cost: 4, maxCapacity: 800, currentLoad: 0 },
        { from: 'DEL', to: 'PNP', mode: 'road', distance: 90, duration: 90, reliability: 0.92, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'PNP', to: 'UMB', mode: 'road', distance: 110, duration: 100, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },

        // --- HIERARCHY CONNECTIONS (Last Mile Road) ---
        // Delhi
        { from: 'DEL', to: 'CP_HO', mode: 'road', distance: 5, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 200, currentLoad: 0 },
        { from: 'CP_HO', to: 'DEL', mode: 'road', distance: 5, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 200, currentLoad: 0 },
        { from: 'CP_HO', to: 'SANSAD_HO', mode: 'road', distance: 1, duration: 5, reliability: 0.99, cost: 0.5, maxCapacity: 100, currentLoad: 0 }, // Very close
        { from: 'SANSAD_HO', to: 'CP_HO', mode: 'road', distance: 1, duration: 5, reliability: 0.99, cost: 0.5, maxCapacity: 100, currentLoad: 0 },
        { from: 'DEL', to: 'CHAN_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.95, cost: 1, maxCapacity: 200, currentLoad: 0 },
        { from: 'CHAN_SO', to: 'DEL', mode: 'road', distance: 8, duration: 25, reliability: 0.95, cost: 1, maxCapacity: 200, currentLoad: 0 },

        // Delhi Hyper-Local
        { from: 'DEL', to: 'ROH_HO', mode: 'road', distance: 20, duration: 45, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'ROH_HO', to: 'DEL', mode: 'road', distance: 20, duration: 45, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'DEL', to: 'SAK_SO', mode: 'road', distance: 15, duration: 40, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'SAK_SO', to: 'DEL', mode: 'road', distance: 15, duration: 40, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'DEL', to: 'DWK_SO', mode: 'road', distance: 25, duration: 50, reliability: 0.90, cost: 3, maxCapacity: 200, currentLoad: 0 },
        { from: 'DWK_SO', to: 'DEL', mode: 'road', distance: 25, duration: 50, reliability: 0.90, cost: 3, maxCapacity: 200, currentLoad: 0 },
        { from: 'DEL', to: 'LXM_SO', mode: 'road', distance: 10, duration: 30, reliability: 0.88, cost: 2, maxCapacity: 200, currentLoad: 0 }, // Congested
        { from: 'LXM_SO', to: 'DEL', mode: 'road', distance: 10, duration: 30, reliability: 0.88, cost: 2, maxCapacity: 200, currentLoad: 0 },

        // Mumbai
        { from: 'BOM', to: 'MUM_GPO', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'MUM_GPO', to: 'BOM', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'MUM_GPO', to: 'NAR_SO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 100, currentLoad: 0 },
        { from: 'NAR_SO', to: 'MUM_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 100, currentLoad: 0 },
        { from: 'BOM', to: 'DAD_HO', mode: 'road', distance: 5, duration: 20, reliability: 0.85, cost: 1, maxCapacity: 200, currentLoad: 0 },
        { from: 'DAD_HO', to: 'BOM', mode: 'road', distance: 5, duration: 20, reliability: 0.85, cost: 1, maxCapacity: 200, currentLoad: 0 },

        // Mumbai Hyper-Local
        { from: 'BOM', to: 'BAN_HO', mode: 'road', distance: 12, duration: 35, reliability: 0.88, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'BAN_HO', to: 'BOM', mode: 'road', distance: 12, duration: 35, reliability: 0.88, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'BOM', to: 'AND_HO', mode: 'road', distance: 18, duration: 50, reliability: 0.85, cost: 3, maxCapacity: 200, currentLoad: 0 },
        { from: 'AND_HO', to: 'BOM', mode: 'road', distance: 18, duration: 50, reliability: 0.85, cost: 3, maxCapacity: 200, currentLoad: 0 },
        { from: 'AND_HO', to: 'BVI_HO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 150, currentLoad: 0 },
        { from: 'BVI_HO', to: 'AND_HO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 150, currentLoad: 0 },
        { from: 'BOM', to: 'CHM_SO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'CHM_SO', to: 'BOM', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },

        // Bangalore
        { from: 'BLR', to: 'IND_SO', mode: 'road', distance: 8, duration: 30, reliability: 0.80, cost: 2, maxCapacity: 200, currentLoad: 0 }, // Traffic!
        { from: 'IND_SO', to: 'BLR', mode: 'road', distance: 8, duration: 30, reliability: 0.80, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'BLR', to: 'JAY_HO', mode: 'road', distance: 7, duration: 25, reliability: 0.85, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'JAY_HO', to: 'BLR', mode: 'road', distance: 7, duration: 25, reliability: 0.85, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'JAY_HO', to: 'KOR_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.90, cost: 1, maxCapacity: 100, currentLoad: 0 }, // Close neighborhood link

        // Bangalore Hyper-Local
        { from: 'BLR', to: 'MAL_SO', mode: 'road', distance: 6, duration: 20, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'MAL_SO', to: 'BLR', mode: 'road', distance: 6, duration: 20, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'BLR', to: 'WHT_SO', mode: 'road', distance: 20, duration: 60, reliability: 0.75, cost: 4, maxCapacity: 200, currentLoad: 0 }, // High traffic
        { from: 'WHT_SO', to: 'BLR', mode: 'road', distance: 20, duration: 60, reliability: 0.75, cost: 4, maxCapacity: 200, currentLoad: 0 },
        { from: 'KOR_SO', to: 'ELE_SO', mode: 'road', distance: 12, duration: 30, reliability: 0.90, cost: 3, maxCapacity: 200, currentLoad: 0 },
        { from: 'ELE_SO', to: 'KOR_SO', mode: 'road', distance: 12, duration: 30, reliability: 0.90, cost: 3, maxCapacity: 200, currentLoad: 0 },

        // Chennai/Kolkata Hyper-Local (Connections to NSH)
        { from: 'MAA', to: 'TNR_HO', mode: 'road', distance: 8, duration: 25, reliability: 0.88, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'TNR_HO', to: 'MAA', mode: 'road', distance: 8, duration: 25, reliability: 0.88, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'MAA', to: 'ANR_SO', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'ANR_SO', to: 'MAA', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'MAA', to: 'ADY_SO', mode: 'road', distance: 12, duration: 35, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'ADY_SO', to: 'MAA', mode: 'road', distance: 12, duration: 35, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },

        { from: 'CCU', to: 'PRK_HO', mode: 'road', distance: 5, duration: 20, reliability: 0.85, cost: 2, maxCapacity: 200, currentLoad: 0 }, // Central
        { from: 'PRK_HO', to: 'CCU', mode: 'road', distance: 5, duration: 20, reliability: 0.85, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'CCU', to: 'SL_SO', mode: 'road', distance: 10, duration: 30, reliability: 0.95, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'SL_SO', to: 'CCU', mode: 'road', distance: 10, duration: 30, reliability: 0.95, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'CCU', to: 'HOW_HO', mode: 'road', distance: 8, duration: 40, reliability: 0.80, cost: 2, maxCapacity: 300, currentLoad: 0 }, // Bridge Traffic
        { from: 'HOW_HO', to: 'CCU', mode: 'road', distance: 8, duration: 40, reliability: 0.80, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // --- PHASE 7 CONNECTIONS (Pan-India Granular Road) ---
        // Jaipur
        { from: 'JAI', to: 'JAI_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'JAI_GPO', to: 'JAI', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'JAI_GPO', to: 'MAN_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.95, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'MAN_SO', to: 'JAI_GPO', mode: 'road', distance: 8, duration: 25, reliability: 0.95, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'JAI_GPO', to: 'MAL_JP_SO', mode: 'road', distance: 10, duration: 30, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'MAL_JP_SO', to: 'JAI_GPO', mode: 'road', distance: 10, duration: 30, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },

        // Ahmedabad
        { from: 'AMD', to: 'AMD_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'AMD_GPO', to: 'AMD', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'AMD', to: 'NAV_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'NAV_SO', to: 'AMD', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'AMD', to: 'MAN_AD_SO', mode: 'road', distance: 6, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'MAN_AD_SO', to: 'AMD', mode: 'road', distance: 6, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },

        // Lucknow
        { from: 'LKO', to: 'LKO_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.96, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'LKO_GPO', to: 'LKO', mode: 'road', distance: 4, duration: 15, reliability: 0.96, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'LKO', to: 'ALI_SO', mode: 'road', distance: 8, duration: 30, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'ALI_SO', to: 'LKO', mode: 'road', distance: 8, duration: 30, reliability: 0.92, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'LKO', to: 'GOM_SO', mode: 'road', distance: 12, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'GOM_SO', to: 'LKO', mode: 'road', distance: 12, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 200, currentLoad: 0 },

        // Hyderabad
        { from: 'HYD', to: 'HYD_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'HYD_GPO', to: 'HYD', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'HYD', to: 'SEC_HO', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 400, currentLoad: 0 }, // Traffic!
        { from: 'SEC_HO', to: 'HYD', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 400, currentLoad: 0 },
        { from: 'HYD', to: 'BAN_HY_SO', mode: 'road', distance: 8, duration: 35, reliability: 0.85, cost: 2, maxCapacity: 200, currentLoad: 0 },
        { from: 'BAN_HY_SO', to: 'HYD', mode: 'road', distance: 8, duration: 35, reliability: 0.85, cost: 2, maxCapacity: 200, currentLoad: 0 },

        // Kochi
        { from: 'COK', to: 'ERK_HO', mode: 'road', distance: 5, duration: 20, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'ERK_HO', to: 'COK', mode: 'road', distance: 5, duration: 20, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'COK', to: 'FTK_SO', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'FTK_SO', to: 'COK', mode: 'road', distance: 10, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'ERK_HO', to: 'KAL_SO', mode: 'road', distance: 3, duration: 15, reliability: 0.96, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'KAL_SO', to: 'ERK_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.96, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // --- PHASE 8 CONNECTIONS (Karnataka Deep Dive) ---
        // Mysuru
        { from: 'MYS', to: 'MYS_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'MYS_GPO', to: 'MYS', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'MYS_GPO', to: 'SAR_SO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SAR_SO', to: 'MYS_GPO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'MYS_GPO', to: 'VVM_SO', mode: 'road', distance: 4, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'VVM_SO', to: 'MYS_GPO', mode: 'road', distance: 4, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'MYS_GPO', to: 'KUV_SO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'KUV_SO', to: 'MYS_GPO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // Hubli-Dharwad
        { from: 'HUBL', to: 'UBL_HO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'UBL_HO', to: 'HUBL', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'UBL_HO', to: 'DWD_HO', mode: 'road', distance: 20, duration: 45, reliability: 0.92, cost: 2, maxCapacity: 500, currentLoad: 0 }, // Twin cities
        { from: 'DWD_HO', to: 'UBL_HO', mode: 'road', distance: 20, duration: 45, reliability: 0.92, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'UBL_HO', to: 'VID_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'VID_SO', to: 'UBL_HO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'DWD_HO', to: 'NAV_SO_KA', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'NAV_SO_KA', to: 'DWD_HO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // Mangalore
        { from: 'MANG', to: 'MNG_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'MNG_HO', to: 'MANG', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'MNG_HO', to: 'KAN_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'KAN_SO', to: 'MNG_HO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'MNG_HO', to: 'SUR_SO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'SUR_SO', to: 'MNG_HO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'MNG_HO', to: 'PAN_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAN_SO', to: 'MNG_HO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Belagavi
        { from: 'BGM', to: 'BGM_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BGM_HO', to: 'BGM', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BGM_HO', to: 'TIL_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'TIL_SO', to: 'BGM_HO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BGM_HO', to: 'CMP_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'CMP_SO', to: 'BGM_HO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BGM_HO', to: 'SHA_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.90, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SHA_SO', to: 'BGM_HO', mode: 'road', distance: 5, duration: 20, reliability: 0.90, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // Gulbarga
        { from: 'GBG', to: 'GBG_HO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'GBG_HO', to: 'GBG', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'GBG_HO', to: 'STR_SO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'STR_SO', to: 'GBG_HO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'GBG_HO', to: 'BRA_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BRA_SO', to: 'GBG_HO', mode: 'road', distance: 4, duration: 15, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'GBG_HO', to: 'UNI_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'UNI_SO', to: 'GBG_HO', mode: 'road', distance: 8, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // --- PHASE 9 CONNECTIONS (Batch 1: Pune, Patna, MP) ---
        // Pune
        { from: 'PUN', to: 'PUN_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'PUN_GPO', to: 'PUN', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'PUN_GPO', to: 'DEC_HO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'DEC_HO', to: 'PUN_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'PUN_GPO', to: 'SHI_SO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SHI_SO', to: 'PUN_GPO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'PUN_GPO', to: 'PIM_HO', mode: 'road', distance: 15, duration: 40, reliability: 0.88, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PIM_HO', to: 'PUN_GPO', mode: 'road', distance: 15, duration: 40, reliability: 0.88, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PIM_HO', to: 'CHI_SO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'CHI_SO', to: 'PIM_HO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // Patna
        { from: 'PAT', to: 'PAT_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'PAT_GPO', to: 'PAT', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'PAT_GPO', to: 'BOR_SO', mode: 'road', distance: 4, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BOR_SO', to: 'PAT_GPO', mode: 'road', distance: 4, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAT_GPO', to: 'KAN_PT_SO', mode: 'road', distance: 5, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'KAN_PT_SO', to: 'PAT_GPO', mode: 'road', distance: 5, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAT_GPO', to: 'PAT_CT_SO', mode: 'road', distance: 10, duration: 40, reliability: 0.85, cost: 2, maxCapacity: 300, currentLoad: 0 }, // Congested
        { from: 'PAT_CT_SO', to: 'PAT_GPO', mode: 'road', distance: 10, duration: 40, reliability: 0.85, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Bhopal
        { from: 'BHO', to: 'BHO_GPO', mode: 'road', distance: 3, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BHO_GPO', to: 'BHO', mode: 'road', distance: 3, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BHO_GPO', to: 'TT_HO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'TT_HO', to: 'BHO_GPO', mode: 'road', distance: 5, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BHO_GPO', to: 'BHL_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'BHL_SO', to: 'BHO_GPO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'TT_HO', to: 'MP_NGR_SO', mode: 'road', distance: 3, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'MP_NGR_SO', to: 'TT_HO', mode: 'road', distance: 3, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // Indore
        { from: 'IND', to: 'IND_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'IND_GPO', to: 'IND', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'IND_GPO', to: 'VIJ_SO', mode: 'road', distance: 6, duration: 20, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'VIJ_SO', to: 'IND_GPO', mode: 'road', distance: 6, duration: 20, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'IND_GPO', to: 'PAL_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAL_SO', to: 'IND_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'IND', to: 'MHW_HO', mode: 'road', distance: 25, duration: 45, reliability: 0.90, cost: 3, maxCapacity: 300, currentLoad: 0 },
        { from: 'MHW_HO', to: 'IND', mode: 'road', distance: 25, duration: 45, reliability: 0.90, cost: 3, maxCapacity: 300, currentLoad: 0 },

        // Nagpur
        { from: 'NAG', to: 'NAG_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'NAG_GPO', to: 'NAG', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'NAG_GPO', to: 'SIT_SO', mode: 'road', distance: 3, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SIT_SO', to: 'NAG_GPO', mode: 'road', distance: 3, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'NAG_GPO', to: 'DHA_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'DHA_SO', to: 'NAG_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'NAG_GPO', to: 'ITW_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'ITW_SO', to: 'NAG_GPO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // --- PHASE 9 CONNECTIONS (Batch 2: Capitals Set 2) ---
        // Bhubaneswar
        { from: 'BBS', to: 'BBS_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BBS_GPO', to: 'BBS', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BBS_GPO', to: 'SAH_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SAH_SO', to: 'BBS_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BBS_GPO', to: 'CSP_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'CSP_SO', to: 'BBS_GPO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'BBS_GPO', to: 'KHA_SO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'KHA_SO', to: 'BBS_GPO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Chandigarh
        { from: 'IXC', to: 'CHD_GPO', mode: 'road', distance: 8, duration: 20, reliability: 0.98, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'CHD_GPO', to: 'IXC', mode: 'road', distance: 8, duration: 20, reliability: 0.98, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'CHD_GPO', to: 'SEC17_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SEC17_SO', to: 'CHD_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'CHD_GPO', to: 'SEC34_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'SEC34_SO', to: 'CHD_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'CHD_GPO', to: 'MAN_TR_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'MAN_TR_SO', to: 'CHD_GPO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Dehradun
        { from: 'DED', to: 'DDN_GPO', mode: 'road', distance: 25, duration: 60, reliability: 0.90, cost: 3, maxCapacity: 500, currentLoad: 0 }, // Airport is far (Jolly Grant)
        { from: 'DDN_GPO', to: 'DED', mode: 'road', distance: 25, duration: 60, reliability: 0.90, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'DDN_GPO', to: 'RAJ_RD_SO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'RAJ_RD_SO', to: 'DDN_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'DDN_GPO', to: 'PRE_NGR_SO', mode: 'road', distance: 8, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PRE_NGR_SO', to: 'DDN_GPO', mode: 'road', distance: 8, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'DDN_GPO', to: 'CLE_TW_SO', mode: 'road', distance: 6, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'CLE_TW_SO', to: 'DDN_GPO', mode: 'road', distance: 6, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Raipur
        { from: 'RPR', to: 'RPR_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'RPR_GPO', to: 'RPR', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'RPR_GPO', to: 'PAN_RP_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAN_RP_SO', to: 'RPR_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'RPR_GPO', to: 'TAT_SO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'TAT_SO', to: 'RPR_GPO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'RPR_GPO', to: 'SHA_NGR_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'SHA_NGR_SO', to: 'RPR_GPO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Ranchi
        { from: 'RNC', to: 'RNC_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'RNC_GPO', to: 'RNC', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'RNC_GPO', to: 'DOR_SO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'DOR_SO', to: 'RNC_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'RNC_GPO', to: 'RAT_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'RAT_SO', to: 'RNC_GPO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'RNC_GPO', to: 'HIN_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'HIN_SO', to: 'RNC_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.92, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // --- PHASE 9 CONNECTIONS (Batch 3: South/East) ---
        // Vijayawada
        { from: 'VJA', to: 'BZA_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BZA_GPO', to: 'VJA', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'BZA_GPO', to: 'BEN_CIR_SO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BEN_CIR_SO', to: 'BZA_GPO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BZA_GPO', to: 'GOV_PET_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'GOV_PET_SO', to: 'BZA_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'BZA_GPO', to: 'PAT_MATA_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAT_MATA_SO', to: 'BZA_GPO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Trivandrum
        { from: 'TRV', to: 'TVM_GPO', mode: 'road', distance: 4, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'TVM_GPO', to: 'TRV', mode: 'road', distance: 4, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'TVM_GPO', to: 'THA_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'THA_SO', to: 'TVM_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'TVM_GPO', to: 'KOW_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'KOW_SO', to: 'TVM_GPO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'TVM_GPO', to: 'PER_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'PER_SO', to: 'TVM_GPO', mode: 'road', distance: 8, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Guwahati
        { from: 'GHS', to: 'GHY_GPO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'GHY_GPO', to: 'GHS', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'GHY_GPO', to: 'PAL_BAZ_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'PAL_BAZ_SO', to: 'GHY_GPO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'GHY_GPO', to: 'DIS_PUR_SO', mode: 'road', distance: 8, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 }, // Capital complex
        { from: 'DIS_PUR_SO', to: 'GHY_GPO', mode: 'road', distance: 8, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'GHY_GPO', to: 'FAN_BAZ_SO', mode: 'road', distance: 4, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'FAN_BAZ_SO', to: 'GHY_GPO', mode: 'road', distance: 4, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // --- PHASE 9 CONNECTIONS (Batch 4: Tier 2) ---
        // Coimbatore
        { from: 'CJB', to: 'CBE_HO', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'CBE_HO', to: 'CJB', mode: 'road', distance: 2, duration: 10, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'CBE_HO', to: 'GAN_PUR_SO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'GAN_PUR_SO', to: 'CBE_HO', mode: 'road', distance: 3, duration: 12, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'CBE_HO', to: 'PEE_MED_SO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 }, // Near Airport
        { from: 'PEE_MED_SO', to: 'CBE_HO', mode: 'road', distance: 8, duration: 25, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'CBE_HO', to: 'RSP_URM_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'RSP_URM_SO', to: 'CBE_HO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },

        // Visakhapatnam
        { from: 'VTZ', to: 'VIZ_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'VIZ_HO', to: 'VTZ', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'VIZ_HO', to: 'DWA_NGR_SO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'DWA_NGR_SO', to: 'VIZ_HO', mode: 'road', distance: 4, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'VIZ_HO', to: 'MVP_COL_SO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'MVP_COL_SO', to: 'VIZ_HO', mode: 'road', distance: 6, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'VIZ_HO', to: 'GAJ_WAK_SO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'GAJ_WAK_SO', to: 'VIZ_HO', mode: 'road', distance: 15, duration: 40, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Varanasi
        { from: 'VNS', to: 'VNS_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'VNS_HO', to: 'VNS', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'VNS_HO', to: 'LAN_KA_SO', mode: 'road', distance: 5, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 }, // BHU Area
        { from: 'LAN_KA_SO', to: 'VNS_HO', mode: 'road', distance: 5, duration: 25, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'VNS_HO', to: 'CAN_TT_SO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'CAN_TT_SO', to: 'VNS_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'VNS_HO', to: 'GOD_WLI_SO', mode: 'road', distance: 4, duration: 30, reliability: 0.85, cost: 2, maxCapacity: 300, currentLoad: 0 }, // Very Crowded
        { from: 'GOD_WLI_SO', to: 'VNS_HO', mode: 'road', distance: 4, duration: 30, reliability: 0.85, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // Kanpur
        { from: 'CNB', to: 'KNP_HO', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'KNP_HO', to: 'CNB', mode: 'road', distance: 3, duration: 15, reliability: 0.98, cost: 1, maxCapacity: 500, currentLoad: 0 },
        { from: 'KNP_HO', to: 'MAL_RD_SO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'MAL_RD_SO', to: 'KNP_HO', mode: 'road', distance: 2, duration: 10, reliability: 0.95, cost: 1, maxCapacity: 300, currentLoad: 0 },
        { from: 'KNP_HO', to: 'SWAR_NGR_SO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'SWAR_NGR_SO', to: 'KNP_HO', mode: 'road', distance: 5, duration: 20, reliability: 0.92, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'KNP_HO', to: 'KID_WAI_SO', mode: 'road', distance: 8, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },
        { from: 'KID_WAI_SO', to: 'KNP_HO', mode: 'road', distance: 8, duration: 30, reliability: 0.90, cost: 2, maxCapacity: 300, currentLoad: 0 },

        // --- INTERNATIONAL AIR ROUTES ---
        { from: 'BOM', to: 'DXB', mode: 'air', distance: 1930, duration: 200, reliability: 0.98, cost: 120, maxCapacity: 800, currentLoad: 0 },
        { from: 'DXB', to: 'BOM', mode: 'air', distance: 1930, duration: 200, reliability: 0.98, cost: 120, maxCapacity: 800, currentLoad: 0 },
        { from: 'DEL', to: 'DXB', mode: 'air', distance: 2200, duration: 230, reliability: 0.97, cost: 130, maxCapacity: 800, currentLoad: 0 },
        { from: 'DXB', to: 'DEL', mode: 'air', distance: 2200, duration: 230, reliability: 0.97, cost: 130, maxCapacity: 800, currentLoad: 0 },

        { from: 'DXB', to: 'LHR', mode: 'air', distance: 5500, duration: 450, reliability: 0.96, cost: 300, maxCapacity: 1000, currentLoad: 0 },
        { from: 'LHR', to: 'DXB', mode: 'air', distance: 5500, duration: 450, reliability: 0.96, cost: 300, maxCapacity: 1000, currentLoad: 0 },
        { from: 'LHR', to: 'JFK', mode: 'air', distance: 5500, duration: 480, reliability: 0.95, cost: 350, maxCapacity: 1000, currentLoad: 0 },
        { from: 'JFK', to: 'LHR', mode: 'air', distance: 5500, duration: 480, reliability: 0.95, cost: 350, maxCapacity: 1000, currentLoad: 0 },

        { from: 'MAA', to: 'SIN', mode: 'air', distance: 2900, duration: 250, reliability: 0.98, cost: 150, maxCapacity: 700, currentLoad: 0 },
        { from: 'SIN', to: 'MAA', mode: 'air', distance: 2900, duration: 250, reliability: 0.98, cost: 150, maxCapacity: 700, currentLoad: 0 },
        { from: 'CCU', to: 'SIN', mode: 'air', distance: 2900, duration: 250, reliability: 0.97, cost: 140, maxCapacity: 700, currentLoad: 0 },
        { from: 'SIN', to: 'CCU', mode: 'air', distance: 2900, duration: 250, reliability: 0.97, cost: 140, maxCapacity: 700, currentLoad: 0 },

        { from: 'SIN', to: 'HND', mode: 'air', distance: 5300, duration: 420, reliability: 0.96, cost: 300, maxCapacity: 900, currentLoad: 0 },
        { from: 'HND', to: 'SIN', mode: 'air', distance: 5300, duration: 420, reliability: 0.96, cost: 300, maxCapacity: 900, currentLoad: 0 },

        { from: 'SIN', to: 'SYD', mode: 'air', distance: 6300, duration: 480, reliability: 0.96, cost: 350, maxCapacity: 900, currentLoad: 0 },
        { from: 'SYD', to: 'SIN', mode: 'air', distance: 6300, duration: 480, reliability: 0.96, cost: 350, maxCapacity: 900, currentLoad: 0 },

        // --- INTERNATIONAL WATER ROUTES ---
        { from: 'BOM', to: 'DXB', mode: 'water', distance: 1930, duration: 2880, reliability: 0.99, cost: 20, maxCapacity: 10000, currentLoad: 0 },
        { from: 'DXB', to: 'BOM', mode: 'water', distance: 1930, duration: 2880, reliability: 0.99, cost: 20, maxCapacity: 10000, currentLoad: 0 },
        { from: 'MAA', to: 'SIN', mode: 'water', distance: 2900, duration: 4320, reliability: 0.99, cost: 30, maxCapacity: 10000, currentLoad: 0 }, // 3 days
        { from: 'SIN', to: 'MAA', mode: 'water', distance: 2900, duration: 4320, reliability: 0.99, cost: 30, maxCapacity: 10000, currentLoad: 0 },

        // --- UNIVERSAL LAST MILE ROAD MESH (100% Connectivity) ---
        // Ensure every hub has at least one Road link to a major hub

        // Uttar Pradesh (Orphans)
        { from: 'ALI', to: 'AGR', mode: 'road', distance: 90, duration: 120, reliability: 0.90, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'AGR', to: 'ALI', mode: 'road', distance: 90, duration: 120, reliability: 0.90, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'MRT', to: 'DEL', mode: 'road', distance: 70, duration: 90, reliability: 0.95, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'DEL', to: 'MRT', mode: 'road', distance: 70, duration: 90, reliability: 0.95, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'GKP', to: 'LKO', mode: 'road', distance: 270, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'LKO', to: 'GKP', mode: 'road', distance: 270, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'PRJ', to: 'VNS', mode: 'road', distance: 120, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'VNS', to: 'PRJ', mode: 'road', distance: 120, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'JHS', to: 'GWL', mode: 'road', distance: 100, duration: 120, reliability: 0.95, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'GWL', to: 'JHS', mode: 'road', distance: 100, duration: 120, reliability: 0.95, cost: 3, maxCapacity: 500, currentLoad: 0 },

        // Maharashtra (Orphans)
        { from: 'AMI', to: 'NAG', mode: 'road', distance: 150, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'NAG', to: 'AMI', mode: 'road', distance: 150, duration: 180, reliability: 0.90, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'NAS', to: 'BOM', mode: 'road', distance: 165, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'BOM', to: 'NAS', mode: 'road', distance: 165, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'AUR', to: 'PUN', mode: 'road', distance: 235, duration: 300, reliability: 0.88, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'PUN', to: 'AUR', mode: 'road', distance: 235, duration: 300, reliability: 0.88, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'SOL', to: 'PUN', mode: 'road', distance: 250, duration: 300, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'PUN', to: 'SOL', mode: 'road', distance: 250, duration: 300, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'KOL', to: 'PUN', mode: 'road', distance: 230, duration: 300, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'PUN', to: 'KOL', mode: 'road', distance: 230, duration: 300, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },

        // Karnataka (Orphans)
        { from: 'DAV', to: 'BLR', mode: 'road', distance: 260, duration: 300, reliability: 0.92, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'BLR', to: 'DAV', mode: 'road', distance: 260, duration: 300, reliability: 0.92, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'BGM', to: 'GOA', mode: 'road', distance: 120, duration: 180, reliability: 0.85, cost: 4, maxCapacity: 500, currentLoad: 0 }, // Ghats
        { from: 'GOA', to: 'BGM', mode: 'road', distance: 120, duration: 180, reliability: 0.85, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'GBG', to: 'HYD', mode: 'road', distance: 230, duration: 300, reliability: 0.88, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'HYD', to: 'GBG', mode: 'road', distance: 230, duration: 300, reliability: 0.88, cost: 5, maxCapacity: 500, currentLoad: 0 },

        // Andhra / Telangana (Orphans)
        { from: 'TIR', to: 'MAA', mode: 'road', distance: 135, duration: 180, reliability: 0.94, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'MAA', to: 'TIR', mode: 'road', distance: 135, duration: 180, reliability: 0.94, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'KUR', to: 'HYD', mode: 'road', distance: 210, duration: 240, reliability: 0.92, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'HYD', to: 'KUR', mode: 'road', distance: 210, duration: 240, reliability: 0.92, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'KMN', to: 'HYD', mode: 'road', distance: 160, duration: 200, reliability: 0.90, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'HYD', to: 'KMN', mode: 'road', distance: 160, duration: 200, reliability: 0.90, cost: 4, maxCapacity: 500, currentLoad: 0 },

        // Kerala (Last Mile)
        { from: 'TCR', to: 'COK', mode: 'road', distance: 80, duration: 100, reliability: 0.95, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'COK', to: 'TCR', mode: 'road', distance: 80, duration: 100, reliability: 0.95, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'CAL', to: 'COK', mode: 'road', distance: 180, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'COK', to: 'CAL', mode: 'road', distance: 180, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'TRV', to: 'COK', mode: 'road', distance: 200, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'COK', to: 'TRV', mode: 'road', distance: 200, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 500, currentLoad: 0 },

        // Bihar / East (Orphans)
        { from: 'MUZ', to: 'PAT', mode: 'road', distance: 75, duration: 120, reliability: 0.85, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'PAT', to: 'MUZ', mode: 'road', distance: 75, duration: 120, reliability: 0.85, cost: 3, maxCapacity: 500, currentLoad: 0 },
        { from: 'GAYA', to: 'PAT', mode: 'road', distance: 100, duration: 150, reliability: 0.88, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'PAT', to: 'GAYA', mode: 'road', distance: 100, duration: 150, reliability: 0.88, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'BJU', to: 'PAT', mode: 'road', distance: 110, duration: 150, reliability: 0.88, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'PAT', to: 'BJU', mode: 'road', distance: 110, duration: 150, reliability: 0.88, cost: 4, maxCapacity: 500, currentLoad: 0 },

        // MP / Central (Last Mile)
        { from: 'GWL', to: 'AGR', mode: 'road', distance: 120, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'AGR', to: 'GWL', mode: 'road', distance: 120, duration: 150, reliability: 0.92, cost: 4, maxCapacity: 500, currentLoad: 0 },
        { from: 'JBP', to: 'NAG', mode: 'road', distance: 275, duration: 300, reliability: 0.90, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'NAG', to: 'JBP', mode: 'road', distance: 275, duration: 300, reliability: 0.90, cost: 6, maxCapacity: 500, currentLoad: 0 },

        // Tamil Nadu (Last Mile)
        { from: 'VEL', to: 'MAA', mode: 'road', distance: 140, duration: 180, reliability: 0.94, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'MAA', to: 'VEL', mode: 'road', distance: 140, duration: 180, reliability: 0.94, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'TNJ', to: 'TRI', mode: 'road', distance: 60, duration: 80, reliability: 0.95, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'TRI', to: 'TNJ', mode: 'road', distance: 60, duration: 80, reliability: 0.95, cost: 2, maxCapacity: 500, currentLoad: 0 },
        { from: 'TNV', to: 'IXM', mode: 'road', distance: 160, duration: 180, reliability: 0.92, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'IXM', to: 'TNV', mode: 'road', distance: 160, duration: 180, reliability: 0.92, cost: 5, maxCapacity: 500, currentLoad: 0 },
        { from: 'SLM', to: 'BLR', mode: 'road', distance: 200, duration: 240, reliability: 0.92, cost: 5, maxCapacity: 600, currentLoad: 0 }, // Important Link
        { from: 'BLR', to: 'SLM', mode: 'road', distance: 200, duration: 240, reliability: 0.92, cost: 5, maxCapacity: 600, currentLoad: 0 },

        // West Bengal (Last Mile)
        { from: 'SIL', to: 'CCU', mode: 'road', distance: 580, duration: 720, reliability: 0.80, cost: 12, maxCapacity: 400, currentLoad: 0 }, // Very Long
        { from: 'CCU', to: 'SIL', mode: 'road', distance: 580, duration: 720, reliability: 0.80, cost: 12, maxCapacity: 400, currentLoad: 0 },
        { from: 'KGP', to: 'CCU', mode: 'road', distance: 130, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'CCU', to: 'KGP', mode: 'road', distance: 130, duration: 180, reliability: 0.92, cost: 4, maxCapacity: 600, currentLoad: 0 },
        { from: 'ASN', to: 'CCU', mode: 'road', distance: 210, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 600, currentLoad: 0 },
        { from: 'CCU', to: 'ASN', mode: 'road', distance: 210, duration: 240, reliability: 0.90, cost: 5, maxCapacity: 600, currentLoad: 0 },

        // Odisha (Last Mile)
        { from: 'CTC', to: 'BBS', mode: 'road', distance: 25, duration: 45, reliability: 0.95, cost: 2, maxCapacity: 800, currentLoad: 0 },
        { from: 'BBS', to: 'CTC', mode: 'road', distance: 25, duration: 45, reliability: 0.95, cost: 2, maxCapacity: 800, currentLoad: 0 },
        { from: 'SBP', to: 'RPR', mode: 'road', distance: 280, duration: 360, reliability: 0.85, cost: 8, maxCapacity: 500, currentLoad: 0 }, // NH53
        { from: 'RPR', to: 'SBP', mode: 'road', distance: 280, duration: 360, reliability: 0.85, cost: 8, maxCapacity: 500, currentLoad: 0 },

        // Rajasthan (Last Mile)
        { from: 'JSA', to: 'JOD', mode: 'road', distance: 280, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'JOD', to: 'JSA', mode: 'road', distance: 280, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'BKB', to: 'JOD', mode: 'road', distance: 250, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'JOD', to: 'BKB', mode: 'road', distance: 250, duration: 300, reliability: 0.88, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'UDR', to: 'AMD', mode: 'road', distance: 260, duration: 300, reliability: 0.90, cost: 6, maxCapacity: 500, currentLoad: 0 },
        { from: 'AMD', to: 'UDR', mode: 'road', distance: 260, duration: 300, reliability: 0.90, cost: 6, maxCapacity: 500, currentLoad: 0 },
    ];

    // Give each connection a unique ID for simulation tracking
    CONNECTIONS.forEach((c, idx) => c.id = `edge_${idx}`);

    function getHubs() { return HUBS; }
    function getConnections() { return CONNECTIONS; }

    return {
        HUBS,
        CONNECTIONS,
        getHubs,
        getConnections
    };
})();
