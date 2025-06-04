document.addEventListener('DOMContentLoaded', function() {
    const nextButton = document.getElementById('nextButton');
    const backButton = document.getElementById('backButton');
    const lookupButton = document.getElementById('lookupButton');
    const statusDiv = document.getElementById('status');

    backButton.addEventListener('click', function() {
        // Get the active tab
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            const currentTab = tabs[0];
            // Go back in history
            chrome.tabs.goBack(currentTab.id, function() {
                if (chrome.runtime.lastError) {
                    statusDiv.textContent = 'No previous page to go back to';
                } else {
                    statusDiv.textContent = 'Navigated back';
                }
            });
        });
    });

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

    lookupButton.addEventListener('click', function() {
        chrome.tabs.query({active: true, currentWindow: true}, function(tabs) {
            const currentTab = tabs[0];
            // Ask content script for the MC number
            chrome.tabs.sendMessage(currentTab.id, {action: "getMCNumber"}, function(response) {
                if (response && response.mcNumber) {
                    const urlPattern = 'https://lookup.ecarriercheck.com/dir/carrier/';
                    const newUrl = `${urlPattern}${response.mcNumber}`;
                    // Find any tab with the exact same URL
                    chrome.tabs.query({url: newUrl}, function(matchingTabs) {
                        if (matchingTabs && matchingTabs.length > 0) {
                            // Close all matching tabs with the exact same URL
                            const tabIds = matchingTabs.map(tab => tab.id);
                            chrome.tabs.remove(tabIds, function() {
                                // After closing, open the new tab
                                chrome.tabs.create({url: newUrl});
                            });
                        } else {
                            // No matching tab, just open
                            chrome.tabs.create({url: newUrl});
                        }
                    });
                } else {
                    let errorMsg = 'Could not get MC number from page.';
                    if (response && response.error) {
                        errorMsg += ` Reason: ${response.error}`;
                    }
                    statusDiv.textContent = errorMsg;
                }
            });
        });
    });
}); 