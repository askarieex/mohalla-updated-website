// Script to prepare the Next.js application for production deployment
const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

console.log('🚀 Starting production build process...');

// 1. Create .env.production file if it doesn't exist
const envFilePath = path.join(process.cwd(), '.env.production');
const envFileContent = `# Environment variables for production build
# Replace with your actual production URLs
NEXT_PUBLIC_API_URL=https://mohallapaatshala.org/api
`;

try {
    if (!fs.existsSync(envFilePath)) {
        console.log('📝 Creating .env.production file...');
        fs.writeFileSync(envFilePath, envFileContent);
        console.log('✅ .env.production file created successfully.');
    } else {
        console.log('ℹ️ .env.production file already exists.');
    }
} catch (err) {
    console.error('❌ Error creating .env.production file:', err);
}

// 2. Run the build command
try {
    console.log('🔨 Building application...');
    execSync('npm run build', { stdio: 'inherit' });
    console.log('✅ Build completed successfully.');
} catch (err) {
    console.error('❌ Build failed:', err);
    process.exit(1);
}

// 3. Copy necessary files to the out directory
try {
    console.log('📂 Copying additional files...');

    // Make sure the public/api directory is copied to the out folder
    const apiSourceDir = path.join(process.cwd(), 'public', 'api');
    const apiDestDir = path.join(process.cwd(), 'out', 'api');

    // Create the destination directory if it doesn't exist
    if (!fs.existsSync(apiDestDir)) {
        fs.mkdirSync(apiDestDir, { recursive: true });
    }

    // Copy all PHP files
    const copyDir = (src, dest) => {
        const entries = fs.readdirSync(src, { withFileTypes: true });

        for (const entry of entries) {
            const srcPath = path.join(src, entry.name);
            const destPath = path.join(dest, entry.name);

            if (entry.isDirectory()) {
                // Create directory if it doesn't exist
                if (!fs.existsSync(destPath)) {
                    fs.mkdirSync(destPath, { recursive: true });
                }
                copyDir(srcPath, destPath);
            } else {
                fs.copyFileSync(srcPath, destPath);
            }
        }
    };

    if (fs.existsSync(apiSourceDir)) {
        copyDir(apiSourceDir, apiDestDir);
        console.log('✅ API files copied successfully.');
    } else {
        console.log('⚠️ API directory not found in public folder.');
    }

    // Copy .htaccess
    const htaccessSource = path.join(process.cwd(), 'public', '.htaccess');
    const htaccessDest = path.join(process.cwd(), 'out', '.htaccess');

    if (fs.existsSync(htaccessSource)) {
        fs.copyFileSync(htaccessSource, htaccessDest);
        console.log('✅ .htaccess file copied.');
    } else {
        console.log('⚠️ .htaccess file not found in public folder. Creating a basic one...');

        // Create a basic .htaccess file for handling API requests and CORS
        const htaccessContent = `
# Enable URL rewriting
RewriteEngine On

# Enable CORS for API requests
<IfModule mod_headers.c>
  # Allow specific origins (replace with your domains)
  SetEnvIf Origin "^http(s)?://(www\.)?(mohallapaatshala\.org|localhost:3000|127\.0\.0\.1:3000)$" origin=$0
  Header set Access-Control-Allow-Origin "%{origin}e" env=origin
  Header set Access-Control-Allow-Methods "GET, POST, OPTIONS"
  Header set Access-Control-Allow-Headers "Content-Type, Accept"
  
  # Handle OPTIONS preflight requests
  RewriteCond %{REQUEST_METHOD} OPTIONS
  RewriteRule ^(.*)$ $1 [R=200,L]
</IfModule>

# Only rewrite if file/directory doesn't exist
RewriteCond %{REQUEST_FILENAME} !-f
RewriteCond %{REQUEST_FILENAME} !-d

# Make sure the API requests go to actual PHP files
RewriteRule ^api/(.*)\.php$ api/$1.php [L]

# For all other paths that aren't files or directories, serve index.html
RewriteRule ^(.*)$ index.html [L]
`;
        fs.writeFileSync(htaccessDest, htaccessContent);
        console.log('✅ Basic .htaccess file created.');
    }

    // Create a robots.txt file if it doesn't exist
    const robotsSource = path.join(process.cwd(), 'public', 'robots.txt');
    const robotsDest = path.join(process.cwd(), 'out', 'robots.txt');

    if (fs.existsSync(robotsSource)) {
        fs.copyFileSync(robotsSource, robotsDest);
        console.log('✅ robots.txt file copied.');
    } else {
        const robotsContent = `User-agent: *
Allow: /

Sitemap: https://mohallapaatshala.org/sitemap.xml
`;
        fs.writeFileSync(robotsDest, robotsContent);
        console.log('✅ Basic robots.txt file created.');
    }

    console.log('✅ All additional files copied successfully.');
} catch (err) {
    console.error('❌ Error copying additional files:', err);
}

console.log('\n🎉 Build and export process completed!');
console.log('\nYour website is ready for deployment in the "out" directory.');
console.log('\nDeployment Instructions:');
console.log('1. Upload all files from the "out" directory to your hosting provider');
console.log('2. Make sure PHP is enabled on your server');
console.log('3. Set up your database connection in the api/payment_process.php file');
console.log('4. Test the website to ensure everything works correctly');
console.log('5. If payment gateway still has issues, verify CORS settings on the server');
console.log('\nHappy deployment! 🚀\n'); 