CREATE TABLE appointments (
    id INT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    user_id INT NOT NULL,
    pet_name VARCHAR(100) NOT NULL,
    owner_name VARCHAR(200) NOT NULL,
    visit_date DATE NOT NULL,
    visit_time TIME NOT NULL,
    notes TEXT NOT NULL,
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    rating SMALLINT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT CURRENT_TIMESTAMP,
    -- susiejamas vizitas su vartotoju
    CONSTRAINT appointments_user_fk FOREIGN KEY (user_id) REFERENCES users (id) ON DELETE CASCADE,
    -- leidžiamos ti kdvi būsenos
    CONSTRAINT appointments_status_check CHECK (status IN ('pending', 'approved')),
    -- leidžiamas įvertinimas nuo 1 iki 5
    CONSTRAINT appointments_rating_check CHECK (rating BETWEEN 1 AND 5)
);

-- Indeksas greitesnei vartotojo vizitų paieškai
CREATE INDEX idx_appointments_user_id ON appointments (user_id);

-- indeksas vizitų paieškai ir rikaivimui pagal datą ir laiką
CREATE INDEX idx_appointments_vist_date_time ON appointments (visit_date, visit_time);