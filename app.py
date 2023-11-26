from flask import Flask, render_template
from flask_sqlalchemy import SQLAlchemy
from datetime import datetime

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'mysql://root:illinois1867@34.132.208.82:3306/StudyAbroad'
db = SQLAlchemy(app)

class Profile(db.Model):
    __tablename__ = 'Profile'
    UserId = db.Column(db.Integer, primary_key=True)
    Email = db.Column(db.String(255), nullable=False)
    Password = db.Column(db.String(255), nullable=False)
    LastName = db.Column(db.String(255), nullable=False)
    FirstName = db.Column(db.String(255), nullable=False)
    Role = db.Column(db.String(255), nullable=False)
    Department = db.Column(db.String(255))
    Courses = db.Column(db.String(255))
    Contact = db.Column(db.String(255), nullable=False)
    InterestArea = db.Column(db.String(255))

class Program(db.Model):
    __tablename__ = 'Program'
    ProgramId = db.Column(db.Integer, primary_key=True)
    ProgramName = db.Column(db.String(255), nullable=False)
    Country = db.Column(db.String(255), nullable=False)
    StartDate = db.Column(db.Date, nullable=False)
    EndDate = db.Column(db.Date, nullable=False)
    Term = db.Column(db.String(255))
    EstimatedPrice = db.Column(db.Integer)
    MinGPA = db.Column(db.Integer)
    ClassStanding = db.Column(db.String(255))
    HousingType = db.Column(db.String(255))
    University = db.Column(db.String(255))
    Department = db.Column(db.String(255))
    Deadline = db.Column(db.Date)

class Enrollment(db.Model):
    __tablename__ = 'Enrollment'
    UserId = db.Column(db.Integer, db.ForeignKey('profile.UserId'), primary_key=True)
    ProgramId = db.Column(db.Integer, db.ForeignKey('program.ProgramId'), primary_key=True)

class Blog(db.Model):
    __tablename__ = 'Blog'
    BlogId = db.Column(db.Integer, primary_key=True)
    UserId = db.Column(db.Integer, db.ForeignKey('profile.UserId'))
    BlogTitle = db.Column(db.String(255), nullable=False)
    BlogContent = db.Column(db.String(3000), nullable=False)
    InterestArea = db.Column(db.String(255))
    Country = db.Column(db.String(255), nullable=False)
    DateTime = db.Column(db.Date, nullable=False)

class Comment(db.Model):
    __tablename__ = 'Comment'
    CommentId = db.Column(db.Integer, primary_key=True)
    UserId = db.Column(db.Integer, db.ForeignKey('profile.UserId'))
    BlogId = db.Column(db.Integer, db.ForeignKey('blog.BlogId'))
    DateTime = db.Column(db.Date, nullable=False)
    CommentContent = db.Column(db.String(1000), nullable=False)

class Hashtag(db.Model):
    __tablename__ = 'Hashtag'
    HashtagId = db.Column(db.Integer, primary_key=True)
    HashtagText = db.Column(db.String(255), nullable=False)

class HashTypes(db.Model):
    __tablename__ = 'HashTypes'
    BlogId = db.Column(db.Integer, db.ForeignKey('blog.BlogId'), primary_key=True)
    HashtagId = db.Column(db.Integer, db.ForeignKey('hashtag.HashtagId'), primary_key=True)
    
def get_latest_blog_posts():
    return Blog.query.limit(100).all()

def get_latest_profiles():
    return Profile.query.limit(100).all()

def get_latest_programs():
    return Program.query.limit(100).all()


@app.route('/')
def index():
    return render_template('index.html')

@app.route('/faculty_profiles')
def faculty_profiles():
    profiles = get_latest_profiles()
    return render_template('faculty_profiles.html', profiles=profiles)

@app.route('/study_abroad_resources')
def programs():
    programs = get_latest_programs()
    return render_template('study_abroad_resources.html', programs=programs)

@app.route('/blog')
def blog():
    posts = get_latest_blog_posts()
    return render_template('blog.html', posts=posts)

@app.route('/blog/<int:post_id>')
def blog_post(post_id):
    post = Blog.query.get_or_404(post_id)
    comments = Comment.query.filter_by(BlogId=post_id).all()

    hashtags = (db.session.query(Hashtag)
                .join(HashTypes, Hashtag.HashtagId == HashTypes.HashtagId)
                .filter(HashTypes.BlogId == post_id)
                .all())

    return render_template('blog_post.html', post=post, comments=comments, hashtags=hashtags)

@app.errorhandler(404)
def page_not_found(e):
    # Custom 404 Page
    return render_template('404.html'), 404

if __name__ == '__main__':
    app.run(debug=True)
