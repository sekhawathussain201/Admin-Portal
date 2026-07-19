const PROJECTURL = 'https://rsgnsbvyictxlwrkvuvh.supabase.co';

const PUBLIC_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InJzZ25zYnZ5aWN0eGx3cmt2dXZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODQ0MjgzNDQsImV4cCI6MjEwMDAwNDM0NH0.UrjCsQjfSztufb4PT8vb_SAFGB8Ht8fNW3qPRY7IXAk';

const supabase = window.supabase.createClient(PROJECTURL, PUBLIC_ANON_KEY);


export default supabase

