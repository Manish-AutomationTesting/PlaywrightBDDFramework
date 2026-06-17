Feature: Google Search

  Scenario: Search for playwright Keyword
    Given I navigate to Google homepage
    When I enter "Playwright" into the Search bar
    And I click the search button
    Then I should see search result related to "playwright"
