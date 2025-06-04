// Listen for messages from the popup
chrome.runtime.onMessage.addListener(function(request, sender, sendResponse) {
    if (request.action === "incrementNumber") {
        const inputElement = document.getElementById('4');
        if (inputElement) {
            const currentValue = parseInt(inputElement.value);
            if (!isNaN(currentValue)) {
                inputElement.value = (currentValue + 1).toString();
                sendResponse({success: true});
            } else {
                sendResponse({success: false});
            }
        } else {
            sendResponse({success: false});
        }
    } else if (request.action === "submitSearch") {
        const searchButton = document.querySelector('input[type="SUBMIT"][value="Search"]');
        if (searchButton) {
            searchButton.click();
            sendResponse({success: true});
        } else {
            sendResponse({success: false});
        }
    } else if (request.action === "getMCNumber") {
        const inputElement = document.getElementById('4');
        if (inputElement) {
            let mcNumber = null;
            let error = null;
            const value = (inputElement.value || '').trim();
            if (!value) {
                error = 'Input is empty.';
            } else {
                // Try to extract MC number from query string (e.g., 'mc=123456')
                const match = value.match(/mc=(\d+)/i);
                if (match) {
                    mcNumber = match[1];
                } else if (/^\d+$/.test(value)) {
                    // If value is just a number, use it directly
                    mcNumber = value;
                } else {
                    error = 'Input does not contain a valid MC number.';
                }
            }
            sendResponse({mcNumber: mcNumber, error: error});
        } else {
            sendResponse({mcNumber: null, error: 'Input field not found.'});
        }
    }
    return true; // Keep the message channel open for async response
}); 