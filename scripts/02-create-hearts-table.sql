-- Create hearts table for recipient information
CREATE TABLE IF NOT EXISTS hearts (
  id SERIAL PRIMARY KEY,
  user_id INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  recipient_name VARCHAR(255) NOT NULL,
  relationship VARCHAR(255),
  sentiments TEXT,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Enable Row Level Security
ALTER TABLE hearts ENABLE ROW LEVEL SECURITY;

-- Create policies for hearts
CREATE POLICY "Users can view own hearts" ON hearts
  FOR SELECT USING (auth.uid() = user_id);

CREATE POLICY "Users can insert own hearts" ON hearts
  FOR INSERT WITH CHECK (auth.uid() = user_id);

CREATE POLICY "Users can update own hearts" ON hearts
  FOR UPDATE USING (auth.uid() = user_id);

CREATE POLICY "Users can delete own hearts" ON hearts
  FOR DELETE USING (auth.uid() = user_id);
