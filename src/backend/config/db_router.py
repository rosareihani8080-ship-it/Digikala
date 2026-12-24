class ChatRouter:
    def db_for_read(self, model, **hints):
        if model._meta.app_label == 'chat':
            return 'chathistory'
        return None

    db_for_write = db_for_read

    def allow_relation(self, obj1, obj2, **hints):
        if obj1._meta.app_label == 'chat' and obj2._meta.app_label == 'chat':
            return True
        return None

    def allow_migrate(self, db, app_label, model_name=None, **hints):
        if app_label == 'chat':
            return db == 'chathistory'
        if db == 'chathistory':
            return False
        return None