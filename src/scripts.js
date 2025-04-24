import fs from 'fs';
import path from 'path';

const folderPath = 'src/core/ui/components'; // Replace with the path to your folder
const outputFilePath = 'src/core/index1.ts'; // Output file

// Function to grab all components (files) in the folder (and subdirectories)
function grabComponents(folder, writeStream) {
	fs.readdir(folder, (err, files) => {
		if (err) {
			// console.error('Error reading directory:', err);

			return;
		}

		// Loop through each file in the folder
		files.forEach((file) => {
			const filePath = path.join(folder, file);

			// Skip specific files like test.js
			if (file.endsWith('test.tsx') || file.startsWith('use')) {
				return; // Skip this file
			}

			// Check if the file is a directory
			fs.stat(filePath, (err, stats) => {
				if (err) {
					// console.error('Error checking file stats:', err);

					return;
				}

				if (stats.isDirectory()) {
					// If it's a directory, recursively grab its components
					grabComponents(filePath, writeStream); // Recursively call grabComponents for subdirectory
				} else if (filePath.endsWith('.tsx')) {
					// If it's a file and ends with .js, process it
					// Export the component by name
					const fileName = path.basename(file, '.tsx'); // Get the file name without the extension
					const fileImportPath = filePath
						.replace(/\\/g, '/')
						.replace('src/core', '@core');
					writeStream.write(
						`export { default as ${convertToPascalCase(fileName)} } from '${fileImportPath.slice(0, fileImportPath.length - 4)}';\n`
					);
				}
			});
		});
	});
}

// Create a writable stream to the output file
const writeStream = fs.createWriteStream(outputFilePath, {flags: 'w'});

// Write a header to the file
writeStream.write('// Auto-generated imports and exports\n\n');

// Start processing the folder
grabComponents(folderPath, writeStream);

// Close the file when done
writeStream.on('finish', () => {
	// console.log('Finished writing to index.ts');
});

function convertToPascalCase(input) {
	return input
		.split('-') // Split the string by the hyphen
		.map((word) => {
			// Capitalize the first letter of each word and keep the rest lowercase
			return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
		})
		.join(''); // Join all parts back together
}
