from datetime import datetime
from zoneinfo import ZoneInfo


def on_config(config):
    jetzt = datetime.now(ZoneInfo("Europe/Zurich"))
    config.extra["stand"] = jetzt.strftime("%d.%m.%Y, %H:%M Uhr")
    return config
