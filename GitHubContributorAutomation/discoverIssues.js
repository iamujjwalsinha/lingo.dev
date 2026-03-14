require('dotenv').config();
const { Octokit } = require("@octokit/rest");

const octokit = new Octokit({ auth: process.env.GITHUB_TOKEN });

async function discoverIssues() {
    try {
        console.log("Searching for beginner-friendly issues...");

        const query = "label:good-first-issue+state:open+language:JavaScript+language:TypeScript";
        const results = await octokit.search.issuesAndPullRequests({
            q: query,
            sort: "updated",
            order: "desc",
            per_page: 10,
        });

        console.log(`Found ${results.data.items.length} issues:`);
        results.data.items.forEach((issue, index) => {
            console.log(`${index + 1}. ${issue.title} (${issue.html_url})`);
        });
    } catch (error) {
        console.error("Error discovering issues:", error.message);
    }
}

discoverIssues();