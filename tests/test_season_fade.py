"""Run with: python -m unittest tests.test_season_fade"""
import json
import os
import sys
import tempfile
import unittest
from datetime import date
from unittest.mock import patch

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))

from src import depression_calculator as dc


class SeasonFade(unittest.TestCase):
    def test_full_weight_during_the_season(self):
        self.assertEqual(dc.season_fade("NFL", date(2026, 12, 27)), 1.0)
        self.assertEqual(dc.season_fade("NFL", date(2027, 2, 1)), 1.0)
        self.assertEqual(dc.season_fade("MLB", date(2026, 7, 4)), 1.0)
        self.assertEqual(dc.season_fade("NBA", date(2027, 1, 1)), 1.0)

    def test_halves_every_30_days(self):
        self.assertAlmostEqual(dc.season_fade("MLB", date(2026, 12, 2)), 0.5)
        self.assertAlmostEqual(dc.season_fade("MLB", date(2027, 1, 1)), 0.25)

    def test_never_rises_until_the_next_season(self):
        for sport, (start, _) in dc.SEASONS.items():
            fades = [dc.season_fade(sport, date.fromordinal(date(2027, *start).toordinal() - i)) for i in range(1, 40)]
            self.assertEqual(fades, sorted(fades), sport)
            self.assertEqual(dc.season_fade(sport, date(2027, *start)), 1.0, sport)

    def test_old_fantasy_season_stays_faded_during_a_new_one(self):
        self.assertLess(dc.season_fade("Fantasy", date(2026, 12, 27), season_year=2025), 0.001)
        self.assertEqual(dc.season_fade("Fantasy", date(2026, 12, 27), season_year=2026), 1.0)


class MoodImpact(unittest.TestCase):
    def total(self, today):
        team = lambda name, sport, w, l: {
            "name": name, "sport": sport, "record": {"wins": w, "losses": l},
            "expected_performance": 8, "jasons_expectations": 9}
        config = {
            "teams": [team("Tar Heels", "NCAA Basketball", 9, 4), team("Tar Heels", "NCAA Football", 2, 10),
                      team("Cowboys", "NFL", 5, 9), team("Rangers", "MLB", 60, 102)],
            "f1_driver": {"name": "Max", "championship_position": 2},
            "fantasy_team": {"name": "Fantasy", "record": {"wins": 4, "losses": 9}, "espn": {"year": 2025}}}

        class Today(date):
            @classmethod
            def today(cls):
                return today

        with tempfile.NamedTemporaryFile("w", suffix=".json") as f, patch.object(dc, "date", Today):
            json.dump(config, f)
            f.flush()
            return dc.DepressionCalculator(f.name, use_espn_api=False).calculate_total_depression()

    def test_impacts_add_up_to_the_score(self):
        r = self.total(date(2026, 12, 27))
        self.assertAlmostEqual(r["total_score"], 100 / 3 + sum(r["mood_impacts"].values()))

    def test_teams_sharing_a_name_both_count(self):
        names = self.total(date(2026, 12, 27))["breakdown"]
        self.assertIn("Tar Heels (NCAA Basketball)", names)
        self.assertIn("Tar Heels (NCAA Football)", names)

    def test_finished_season_matters_less_each_month(self):
        rangers = [self.total(d)["mood_impacts"][("Rangers", "MLB")]
                   for d in (date(2026, 11, 3), date(2026, 12, 3), date(2027, 1, 3))]
        self.assertTrue(rangers[0] > rangers[1] > rangers[2] > 0)


if __name__ == "__main__":
    unittest.main()
