const TALANTA_CONFIG = {
    supabaseUrl: "https://gfqiwqmfpgiywxizdmcw.supabase.co",
    supabaseAnonKey: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJyZWYiLCJyZWYiOiJnZnFpd3FtZnBnaXl3eGl6ZG1jdyIsInJvbGUiOiJhbm9uIiwiaWF0IjoxNzk3OTMwNjYyLCJleHAiOjIxMTM1MDY2NjZ9.mKwqFXHotIBxRMPkQfzPM58FmXv1gBI1ZbmAGrOiSfU",
    apiBaseUrl: ""
};

window.TALANTA_CONFIG = TALANTA_CONFIG;
window.APP_CONFIG = {
    API_BASE_URL: TALANTA_CONFIG.apiBaseUrl || ""
};

if (window.supabase) {
    window.supabaseClient = window.supabase.createClient(
        TALANTA_CONFIG.supabaseUrl,
        TALANTA_CONFIG.supabaseAnonKey
    );
}
