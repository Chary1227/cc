# cc.py - チャーリー決算

from datetime import datetime

# 家計の基本クラス
class HouseholdAccount:
    def __init__(self, year, month):
        self.year = year
        self.month = month
        self.income = 0
        self.expenses = {}
        self.assets = {}
        self.liabilities = {}
    
    # 収入登録
    def set_income(self, amount):
        self.income = amount

    # 支出追加
    def add_expense(self, category, amount):
        self.expenses[category] = self.expenses.get(category, 0) + amount

    # 資産登録
    def set_asset(self, asset_name, amount):
        self.assets[asset_name] = amount

    # 負債登録
    def set_liability(self, name, amount):
        self.liabilities[name] = amount

    # P/L（損益計算書）
    def generate_pl(self):
        total_expense = sum(self.expenses.values())
        profit = self.income - total_expense
        return {
            "Income": self.income,
            "Expenses": self.expenses,
            "Profit": profit
        }

    # B/S（貸借対照表）
    def generate_bs(self):
        total_assets = sum(self.assets.values())
        total_liabilities = sum(self.liabilities.values())
        equity = total_assets - total_liabilities
        return {
            "Assets": self.assets,
            "Total Assets": total_assets,
            "Liabilities": self.liabilities,
            "Total Liabilities": total_liabilities,
            "Equity": equity
        }

    # CF（キャッシュフロー計算書）
    def generate_cf(self):
        # 仮に収支ベースで簡易的に作る
        return {
            "Net Cash Flow": self.income - sum(self.expenses.values())
        }

# 実行用コード
if __name__ == "__main__":
    today = datetime.today()
    account = HouseholdAccount(today.year, today.month)

    # ダミーデータ
    account.set_income(300000)
    account.add_expense("Rent", 70000)
    account.add_expense("Groceries", 30000)
    account.add_expense("Cafe", 10000)
    account.set_asset("Cash", 500000)
    account.set_liability("Credit Card", 20000)

    print("\n=== P/L 損益計算書 ===")
    print(account.generate_pl())

    print("\n=== B/S 貸借対照表 ===")
    print(account.generate_bs())

    print("\n=== CF キャッシュフロー ===")
    print(account.generate_cf())
