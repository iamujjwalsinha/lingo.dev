const { execSync } = require("child_process");
const fs = require("fs");
const path = require("path");

async function fixIssue(issueUrl) {
    try {
        console.log(`Cloning repository for issue: ${issueUrl}`);

        // Assuming the issue URL is in the format: https://github.com/<owner>/<repo>/issues/<number>
        const match = issueUrl.match(/github\.com\/(.+)\/(.+)\/issues\/(\d+)/);
        if (!match) throw new Error("Invalid GitHub issue URL");

        const [_, owner, repo, issueNumber] = match;
        const repoDir = path.join(__dirname, repo);

        // Clone the repository
        if (!fs.existsSync(repoDir)) {
            execSync(`git clone https://github.com/${owner}/${repo}.git ${repoDir}`, { stdio: "inherit" });
        }

        // Navigate to the repository
        process.chdir(repoDir);

        console.log(`Checking out a new branch for issue #${issueNumber}`);
        execSync(`git checkout -b fix-issue-${issueNumber}`, { stdio: "inherit" });

        console.log("Reproducing the issue...");
        // Add your logic here to reproduce the issue

        console.log("Fixing the issue...");
        // Add your logic here to fix the issue

        console.log("Running tests...");
        execSync("npm test", { stdio: "inherit" });

        console.log("Committing the fix...");
        execSync("git add .", { stdio: "inherit" });
        execSync(`git commit -m 'fix: Resolve issue #${issueNumber}'`, { stdio: "inherit" });

        console.log("Pushing the branch...");
        execSync(`git push origin fix-issue-${issueNumber}`, { stdio: "inherit" });

        console.log("All done! Create a pull request using the GitHub web interface.");
    } catch (error) {
        console.error(error.message);
    }
}

// Example usage
const issueUrl = process.argv[2];
if (!issueUrl) {
    console.error("Usage: node fixIssue.js <issue-url>");
    process.exit(1);
}
fixIssue(issueUrl);