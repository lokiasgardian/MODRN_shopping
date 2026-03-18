function CategorySection() {
  const categories = [
    {
      title: "Men",
      desc: "Relaxed shirts, tailored bottoms, clean layers",
      image:
        "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Women",
      desc: "Elevated basics with sharp seasonal edits",
      image:
        "https://images.unsplash.com/photo-1483985988355-763728e1935b?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Accessories",
      desc: "Bags, belts, and minimal daily essentials",
      image:
        "https://images.unsplash.com/photo-1509695507497-903c140c43b0?auto=format&fit=crop&w=900&q=80"
    },
    {
      title: "Shoes",
      desc: "Street-ready footwear with premium comfort",
      image:
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=900&q=80"
    }
  ];

  return (
    <section className="categories">
      {categories.map((cat, i) => (
        <div
          key={cat.title}
          className="category-card"
          style={{
            backgroundImage: `linear-gradient(180deg, rgba(12, 12, 12, 0.14) 0%, rgba(12, 12, 12, 0.66) 100%), url("${cat.image}")`,
            animationDelay: `${i * 120}ms`
          }}
        >
          <h3>{cat.title}</h3>
          <p>{cat.desc}</p>
        </div>
      ))}
    </section>
  );
}

export default CategorySection;
