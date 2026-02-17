import {ICompany} from '../models/company.interface';

//TODO: to be removed on api integration
export const COMPANIES: ICompany[] = [
	{
		_id: '1',
		name: 'TechFlow Solutions',
		cr_number: 'CR-1001',
		country: 'Saudi Arabia',
		city: 'Riyadh',
		location: 'Riyadh, Saudi Arabia',
		sector: 'Oil & Gass',
		functionalArea: 'Inventory Management',
		contactPerson: {
			name: 'Sarah Johnson',
			title: 'Labor Relations Specialist',
			phoneNumber: '+966 324 464 232',
			email: 'willie.jennings@example.com'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '2',
		name: 'MegaCorp Industries',
		cr_number: 'CR-1002',
		country: 'UAE',
		city: 'Dubai',
		location: 'Dubai, UAE',
		sector: 'Real Estate',
		functionalArea: 'Project Management',
		contactPerson: {
			name: 'John Smith',
			title: 'CEO',
			phoneNumber: '+971 50 123 4567',
			email: 'john.smith@megacorp.com'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '3',
		name: 'GreenEnergy Co',
		cr_number: 'CR-1003',
		country: 'UAE',
		city: 'Abu Dhabi',
		location: 'Abu Dhabi, UAE',
		sector: 'Renewable Energy',
		functionalArea: 'Operations',
		contactPerson: {
			name: 'Ahmad Abdullah',
			title: 'Operations Manager',
			phoneNumber: '+971 2 987 6543',
			email: 'ahmad.a@greenenergy.co'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '4',
		name: 'Global Logistics Ltd',
		cr_number: 'CR-1004',
		country: 'Saudi Arabia',
		city: 'Jeddah',
		location: 'Jeddah, Saudi Arabia',
		sector: 'Transportation',
		functionalArea: 'Supply Chain',
		contactPerson: {
			name: 'Emily Davis',
			title: 'Logistics Coordinator',
			phoneNumber: '+966 2 555 1234',
			email: 'e.davis@globallogistics.com'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '5',
		name: 'Desert Bloom Tech',
		cr_number: 'CR-1005',
		country: 'Qatar',
		city: 'Doha',
		location: 'Doha, Qatar',
		sector: 'IT Services',
		functionalArea: 'Software Development',
		contactPerson: {
			name: 'Khalid Hassan',
			title: 'CTO',
			phoneNumber: '+974 4444 8888',
			email: 'k.hassan@desertbloom.qa'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '6',
		name: 'Oasis Trading LLC',
		cr_number: 'CR-1006',
		country: 'Oman',
		city: 'Muscat',
		location: 'Muscat, Oman',
		sector: 'Retail',
		functionalArea: 'Sales',
		contactPerson: {
			name: 'Fatima Al-Said',
			title: 'Sales Director',
			phoneNumber: '+968 24 555 666',
			email: 'fatima.s@oasistrading.om'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '7',
		name: 'Pearl Finance Group',
		cr_number: 'CR-1007',
		country: 'Bahrain',
		city: 'Manama',
		location: 'Manama, Bahrain',
		sector: 'Banking',
		functionalArea: 'Risk Management',
		contactPerson: {
			name: 'Robert Wilson',
			title: 'Risk Analyst',
			phoneNumber: '+973 17 222 333',
			email: 'r.wilson@pearlfinance.bh'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '8',
		name: 'Skyline Construction',
		cr_number: 'CR-1008',
		country: 'Kuwait',
		city: 'Kuwait City',
		location: 'Kuwait City, Kuwait',
		sector: 'Construction',
		functionalArea: 'Architecture',
		contactPerson: {
			name: 'Yousef Al-Kanderi',
			title: 'Chief Architect',
			phoneNumber: '+965 22 444 555',
			email: 'yousef.k@skyline.kw'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '9',
		name: 'Azure Cloud Solutions',
		cr_number: 'CR-1009',
		country: 'USA',
		city: 'Seattle',
		location: 'Seattle, USA',
		sector: 'Cloud Services',
		functionalArea: 'System Administration',
		contactPerson: {
			name: 'Michael Brown',
			title: 'Lead SysAdmin',
			phoneNumber: '+1 206 555 0101',
			email: 'm.brown@azurecloud.com'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '10',
		name: 'Summit Healthcare',
		cr_number: 'CR-1010',
		country: 'UK',
		city: 'London',
		location: 'London, UK',
		sector: 'Medicine',
		functionalArea: 'Clinical Research',
		contactPerson: {
			name: 'Alice Cooper',
			title: 'Head of Research',
			phoneNumber: '+44 20 7946 0001',
			email: 'a.cooper@summithealth.co.uk'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '11',
		name: 'Nova Media Group',
		cr_number: 'CR-1011',
		country: 'France',
		city: 'Paris',
		location: 'Paris, France',
		sector: 'Advertising',
		functionalArea: 'Marketing',
		contactPerson: {
			name: 'Jean Dupont',
			title: 'Creative Director',
			phoneNumber: '+33 1 42 68 53 00',
			email: 'j.dupont@novamedia.fr'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '12',
		name: 'Terra Minerals',
		cr_number: 'CR-1012',
		country: 'Australia',
		city: 'Perth',
		location: 'Perth, Australia',
		sector: 'Mining',
		functionalArea: 'Geology',
		contactPerson: {
			name: 'David Miller',
			title: 'Senior Geologist',
			phoneNumber: '+61 8 9213 4567',
			email: 'd.miller@terraminerals.com.au'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '13',
		name: 'Zenith Electronics',
		cr_number: 'CR-1013',
		country: 'Japan',
		city: 'Tokyo',
		location: 'Tokyo, Japan',
		sector: 'Manufacturing',
		functionalArea: 'Quality Control',
		contactPerson: {
			name: 'Hiroshi Tanaka',
			title: 'QC Manager',
			phoneNumber: '+81 3 3210 1234',
			email: 'h.tanaka@zenith.jp'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '14',
		name: 'Silverline Travel',
		cr_number: 'CR-1014',
		country: 'Spain',
		city: 'Madrid',
		location: 'Madrid, Spain',
		sector: 'Tourism',
		functionalArea: 'Customer Service',
		contactPerson: {
			name: 'Elena Garcia',
			title: 'Support Specialist',
			phoneNumber: '+34 91 555 12 34',
			email: 'e.garcia@silverline.es'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '15',
		name: 'Blue Star Marine',
		cr_number: 'CR-1015',
		country: 'Singapore',
		city: 'Singapore',
		location: 'Singapore',
		sector: 'Shipping',
		functionalArea: 'Vessel Operations',
		contactPerson: {
			name: 'Lee Wei',
			title: 'Operations Coordinator',
			phoneNumber: '+65 6789 0123',
			email: 'lee.wei@bluestarmarine.sg'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '16',
		name: 'Golden Grain Agri',
		cr_number: 'CR-1016',
		country: 'Egypt',
		city: 'Cairo',
		location: 'Cairo, Egypt',
		sector: 'Agriculture',
		functionalArea: 'Farm Management',
		contactPerson: {
			name: 'Omar Farouk',
			title: 'Farm Supervisor',
			phoneNumber: '+20 2 2345 6789',
			email: 'o.farouk@goldengrain.com.eg'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '17',
		name: 'Pioneer Education',
		cr_number: 'CR-1017',
		country: 'Canada',
		city: 'Toronto',
		location: 'Toronto, Canada',
		sector: 'Education',
		functionalArea: 'Curriculum Development',
		contactPerson: {
			name: 'Sophie Martin',
			title: 'Education Consultant',
			phoneNumber: '+1 416 555 9876',
			email: 's.martin@pioneeredu.ca'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '18',
		name: 'Atlas Aerospace',
		cr_number: 'CR-1018',
		country: 'Germany',
		city: 'Berlin',
		location: 'Berlin, Germany',
		sector: 'Aerospace',
		functionalArea: 'Engineering',
		contactPerson: {
			name: 'Hans Schmidt',
			title: 'Design Engineer',
			phoneNumber: '+49 30 1234 5678',
			email: 'h.schmidt@atlasaero.de'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '19',
		name: 'Coral Reef Resorts',
		cr_number: 'CR-1019',
		country: 'Maldives',
		city: 'Male',
		location: 'Male, Maldives',
		sector: 'Hospitality',
		functionalArea: 'Guest Relations',
		contactPerson: {
			name: 'Ibrahim Raheed',
			title: 'Concierge Manager',
			phoneNumber: '+960 333 4444',
			email: 'i.raheed@coralreef.mv'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '20',
		name: 'Iron Gate Security',
		cr_number: 'CR-1020',
		country: 'Israel',
		city: 'Tel Aviv',
		location: 'Tel Aviv, Israel',
		sector: 'Cybersecurity',
		functionalArea: 'Threat Intelligence',
		contactPerson: {
			name: 'Noam Cohen',
			title: 'Security Analyst',
			phoneNumber: '+972 3 555 7890',
			email: 'n.cohen@irongate.co.il'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '21',
		name: 'Maple Leaf Logistics',
		cr_number: 'CR-1021',
		country: 'Canada',
		city: 'Vancouver',
		location: 'Vancouver, Canada',
		sector: 'Logistics',
		functionalArea: 'Distribution',
		contactPerson: {
			name: 'Chris Taylor',
			title: 'Warehouse Manager',
			phoneNumber: '+1 604 555 1122',
			email: 'c.taylor@mapleleaf.ca'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '22',
		name: 'Swift Delivery Services',
		cr_number: 'CR-1022',
		country: 'UAE',
		city: 'Dubai',
		location: 'Dubai, UAE',
		sector: 'Logistics',
		functionalArea: 'E-commerce',
		contactPerson: {
			name: 'Ali Raza',
			title: 'Fleet Manager',
			phoneNumber: '+971 4 888 7777',
			email: 'ali.raza@swiftdelivery.ae'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	},
	{
		_id: '23',
		name: 'Global Tech Ventures',
		cr_number: 'CR-1023',
		country: 'USA',
		city: 'San Francisco',
		location: 'San Francisco, USA',
		sector: 'Venture Capital',
		functionalArea: 'Investment',
		contactPerson: {
			name: 'Jane Doe',
			title: 'Investment Partner',
			phoneNumber: '+1 415 555 6677',
			email: 'jane.doe@globaltech.vc'
		},
		type: 'company',
		canDeleted: true,
		canEdit: true,
		translations: {}
	}
];
