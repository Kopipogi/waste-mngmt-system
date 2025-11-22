# Smart Waste Segregation System

This project is a web-based application designed to help manage waste segregation and collection. It provides a user-friendly interface for monitoring waste bins, scheduling pickups, and viewing waste analytics.

## Features

*   **Dashboard:** An overview of the waste bins, their status (empty, half, full), and waste analytics.
*   **Map:** A map view of the waste bins, their locations, and their status.
*   **Details:** A detailed view of each waste bin, including its history and status.
*   **Pickup Scheduling:** A form to schedule pickups for waste bins.
*   **Notifications:** A notification panel to alert users of important events.

## Getting Started

To get started with this project, you will need to have a web browser and a code editor.

### Prerequisites

*   A modern web browser (Chrome, Firefox, Safari, etc.)
*   A code editor (VS Code, Sublime Text, etc.)

### Installation

1.  Clone the repository:
    ```bash
    git clone https://github.com/wardislit/waste-mngmt-system.git
    ```
2.  Open the project in your code editor.
3.  Open the `index.html` file in your web browser.

### Google Maps API Key

This project uses the Google Maps API to display the map. To use the map feature, you will need to get a Google Maps API key.

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a new project.
3.  Enable the "Maps JavaScript API" for your project.
4.  Create credentials for your project and get an API key.
5.  Make sure to restrict the API key to your website's domain to prevent unauthorized use.

Once you have the API key, you need to replace the placeholder in the following line in `map.html`:

```html
<script src="https://maps.googleapis.com/maps/api/js?key=YOUR_API_KEY&callback=initMap" async defer></script>
```

## Integrations

### Google Maps API

This project is integrated with the Google Maps API to provide a map view of the waste bins. The map shows the location of each bin and its status. When you click on a bin, you will see a popup with more details about the bin.

## How to Contribute

We welcome contributions to this project. If you would like to contribute, please follow these steps:

1.  Fork the repository.
2.  Create a new branch for your feature or bug fix.
3.  Make your changes.
4.  Commit your changes.
5.  Push your changes to your branch.
6.  Create a pull request.

We will review your pull request and merge it if it meets our standards.

## License

This project is licensed under the MIT License. See the `LICENSE` file for more details.