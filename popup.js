document.addEventListener('DOMContentLoaded', function() {
    const nextButton = document.getElementById('nextButton');
    const statusDiv = document.getElementById('status');

    nextButton.addEventListener('click', function() {
        // Get the active tab
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            const currentTab = tabs[0];
            
            // Check if we're on the correct website
            if (currentTab.url.includes('safer.fmcsa.dot.gov')) {
                // Send message to content script
                chrome.tabs.sendMessage(currentTab.id, {action: "incrementNumber"}, function(response) {
                    if (response && response.success) {
                        statusDiv.textContent = 'Number incremented successfully!';
                        // Send another message to click the Search button
                        chrome.tabs.sendMessage(currentTab.id, {action: "submitSearch"}, function(response) {
                            if (response && response.success) {
                                statusDiv.textContent = 'Form submitted successfully!';
                            } else {
                                statusDiv.textContent = 'Error: Could not submit form';
                            }
                        });
                    } else {
                        statusDiv.textContent = 'Error: Could not find input field';
                    }
                });
            } else {
                statusDiv.textContent = 'Please navigate to FMCSA website';
            }
        });
    });
}); 