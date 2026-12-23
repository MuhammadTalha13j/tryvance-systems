from backend.app.main import valid_email
def test_email_validation():
    assert valid_email('person@example.com')
    assert not valid_email('not-an-email')
