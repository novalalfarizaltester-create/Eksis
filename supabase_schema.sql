CREATE TABLE IF NOT EXISTS messages (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    message TEXT NOT NULL,
    created_at TIMESTAMPTZ DEFAULT TIMEZONE('asia/jakarta', NOW())
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Allow public read messages"
ON messages FOR SELECT TO anon USING (true);

CREATE POLICY "Allow public insert messages"
ON messages FOR INSERT TO anon WITH CHECK (true);

INSERT INTO messages (name, email, message) VALUES
('Dimas Wahyu', 'dimas.wahyu@example.com', 'Tampilan portofolionya bersih dan rapi. Semangat terus menyelesaikan program EKSIS 2026!'),
('Siti Aisyah', 'siti.aisyah@example.com', 'Suka banget sama bagian perbandingan model ML dan rancangan sistem Acarya Homestay.'),
('Budi Santoso', 'budi.santoso@example.com', 'Konsep minimalis monokromnya enak dibaca di mode gelap maupun terang.');
