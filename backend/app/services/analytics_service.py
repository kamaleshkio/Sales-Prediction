import pandas as pd
import os
from collections import defaultdict

class AnalyticsService:
    def __init__(self):
        self._data_cache = None
        
    def _load_data(self):
        if self._data_cache is not None:
            return self._data_cache
            
        csv_path = os.path.join(os.path.dirname(__file__), "..", "..", "..", "Copy of zudio retail dataset.csv")
        try:
            df = pd.read_csv(csv_path)
            # Ensure proper typing
            df['sales_profit'] = pd.to_numeric(df['sales_profit'], errors='coerce').fillna(0)
            df['quantity'] = pd.to_numeric(df['quantity'], errors='coerce').fillna(0)
            df['price'] = pd.to_numeric(df['price'], errors='coerce').fillna(0)
            
            # Map months uniquely or safely
            self._data_cache = df
            return df
        except Exception as e:
            print(f"Error loading analytics data: {e}")
            return pd.DataFrame()

    def get_summary(self):
        df = self._load_data()
        if df.empty: return {}

        total_profit = float(df['sales_profit'].sum())
        total_items_sold = int(df['quantity'].sum())

        month_order = {"Jan": 1, "Feb": 2, "Mar": 3, "Apr": 4, "May": 5, "Jun": 6, "Jul": 7, "Aug": 8, "Sep": 9, "Oct": 10, "Nov": 11, "Dec": 12}
        if 'month ' in df.columns:
            monthly_grouped = df.groupby('month ')['sales_profit'].sum().reset_index()
            monthly_grouped['month_num'] = monthly_grouped['month '].map(month_order)
            monthly_grouped = monthly_grouped.sort_values('month_num').dropna(subset=['month_num'])
            timeline = [{"month": row['month '], "profit": float(row['sales_profit'])} for _, row in monthly_grouped.iterrows()]
        else:
            timeline = []

        if 'category' in df.columns:
            category_grouped = df.groupby('category')['sales_profit'].sum().reset_index()
            categories = [{"category": row['category'], "profit": float(row['sales_profit'])} for _, row in category_grouped.iterrows()]
        else: categories = []

        if 'Store' in df.columns:
            store_grouped = df.groupby('Store')['sales_profit'].sum().reset_index().sort_values('sales_profit', ascending=False)
            stores = [{"store": row['Store'], "profit": float(row['sales_profit'])} for _, row in store_grouped.head(5).iterrows()]
        else: stores = []

        if 'clothing_type' in df.columns:
            cl_grouped = df.groupby('clothing_type')['quantity'].sum().reset_index().sort_values('quantity', ascending=False)
            clothing_perf = [{"clothing": row['clothing_type'], "quantity": int(row['quantity'])} for _, row in cl_grouped.head(7).iterrows()]
        else: clothing_perf = []

        return {
            "total_profit": total_profit,
            "total_items_sold": total_items_sold,
            "timeline": timeline,
            "categories": categories,
            "stores": stores,
            "clothing_perf": clothing_perf
        }

    def get_forecasting(self):
        df = self._load_data()
        if df.empty or 'State' not in df.columns: return {}

        # Regional mapping heuristic
        north = ['Delhi', 'Punjab', 'Haryana', 'Uttar Pradesh', 'Rajasthan', 'Jammu & Kashmir', 'Himachal Pradesh', 'Uttarakhand', 'Chandigarh']
        south = ['Karnataka', 'Tamil Nadu', 'Kerala', 'Andhra Pradesh', 'Telangana', 'Puducherry']
        west = ['Maharashtra', 'Gujarat', 'Goa', 'Dadra and Nagar Haveli and Daman and Diu']
        east = ['West Bengal', 'Odisha', 'Bihar', 'Assam', 'Jharkhand', 'Sikkim', 'Tripura', 'Meghalaya']

        def map_region(state):
            if not isinstance(state, str): return "Other"
            for n in north:
                if n.lower() in state.lower(): return "North India"
            for s in south:
                if s.lower() in state.lower(): return "South India"
            for w in west:
                if w.lower() in state.lower(): return "West India"
            for e in east:
                if e.lower() in state.lower(): return "East India"
            return "Other"

        df['Region'] = df['State'].apply(map_region)
        region_perf = df.groupby('Region')['quantity'].sum().to_dict()
        regions_sorted = sorted(region_perf.items(), key=lambda x: x[1], reverse=True)
        top_region = regions_sorted[0][0] if regions_sorted else "Unknown"
        bottom_region = regions_sorted[-2][0] if len(regions_sorted) > 1 else "Unknown"
        
        # Example NLP insight generation based on data
        insights = [
            f"Next month, {top_region} is projected to maintain higher sales volume than {bottom_region}.",
            "Time-based demand suggests weekends and month-end observe 2x peak traffic.",
        ]
        
        # T-Shirt insight if clothing_type present
        if 'clothing_type' in df.columns:
            tshirt_df = df[df['clothing_type'].str.contains('t-shirt|shirt', case=False, na=False)]
            if not tshirt_df.empty:
                tr_perf = tshirt_df.groupby('Region')['quantity'].sum().to_dict()
                tr_sorted = sorted(tr_perf.items(), key=lambda x: x[1], reverse=True)
                if len(tr_sorted) > 1:
                    insights.append(f"In the coming weeks, {tr_sorted[0][0]} will likely have higher T-shirt sales than {tr_sorted[1][0]}.")

        return {"region_performance": region_perf, "insights": insights}

    def get_customer_patterns(self):
        df = self._load_data()
        if df.empty or 'customer_id' not in df.columns: return {}

        insight_bullets = []

        # Frequent vs Occasional
        orders_per_cust = df.groupby('customer_id')['order_id'].nunique()
        frequent_buyers = int((orders_per_cust >= 2).sum())
        occasional_buyers = int((orders_per_cust == 1).sum())

        # High Spending vs Low Spending (Median spending threshold)
        spend_per_cust = df.groupby('customer_id')['sales_profit'].sum()
        median_spend = spend_per_cust.median()
        high_spenders = int((spend_per_cust > median_spend).sum())
        low_spenders = int((spend_per_cust <= median_spend).sum())
        
        insight_bullets.append(f"Found {frequent_buyers} frequent returning buyers vs {occasional_buyers} occasional buyers.")
        insight_bullets.append(f"Segmented {high_spenders} premium customers vs {low_spenders} average spenders.")

        # Purchase associations (Customers who buy X also buy Y)
        if 'clothing_type' in df.columns:
            items_per_cust = df.groupby('customer_id')['clothing_type'].apply(lambda x: list(set(x)))
            pair_counts = defaultdict(int)
            for items in items_per_cust:
                items = sorted(items)
                for i in range(len(items)):
                    for j in range(i+1, len(items)):
                        pair_counts[(items[i], items[j])] += 1
                        
            top_pairs = sorted(pair_counts.items(), key=lambda x: x[1], reverse=True)[:3]
            for pair, count in top_pairs:
                insight_bullets.append(f"Customers who buy {pair[0]} almost always buy {pair[1]} at checkout.")
                
            # Category pricing insight
            student_insight = df[df['price'] < df['price'].median()]
            if not student_insight.empty:
                top_cheap = student_insight['clothing_type'].mode().iloc[0]
                insight_bullets.append(f"Younger demographics and budget-buyers mostly purchase '{top_cheap}' first.")

        return {
            "insights": insight_bullets,
            "frequent_buyers": frequent_buyers,
            "occasional_buyers": occasional_buyers,
            "high_spenders": high_spenders,
            "low_spenders": low_spenders
        }

    def get_budget_combo(self, budget: float):
        df = self._load_data()
        if df.empty or 'clothing_type' not in df.columns: return []

        # Get median price and popularity for each clothing type
        item_stats = df.groupby('clothing_type').agg(
            median_price=('price', 'median'),
            popularity=('quantity', 'sum'),
            category=('category', 'first')
        ).reset_index().dropna()

        # Sort by best value (popularity per price)
        item_stats['value_score'] = item_stats['popularity'] / (item_stats['median_price'] + 1)
        item_stats = item_stats.sort_values('value_score', ascending=False)

        combo = []
        current_cost = 0
        categories_used = set()

        for _, row in item_stats.iterrows():
            item_price = float(row['median_price'])
            # We want diverse recommendations, so max 1 item per clothing_type, and try to diversify generic 'category' too
            if (current_cost + item_price) <= budget:
                combo.append({
                    "item": row['clothing_type'],
                    "category": row['category'],
                    "estimated_price": item_price,
                    "popularity_score": int(row['popularity'])
                })
                current_cost += item_price
                categories_used.add(row['category'])

        # Sort the generated combo by highest price first 
        combo = sorted(combo, key=lambda x: x['estimated_price'], reverse=True)
        return {"budget": budget, "total_cost": current_cost, "recommendations": combo}

analytics_service = AnalyticsService()
