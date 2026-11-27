$(document).ready(function () {

    // Append a new post at the bottom
    $("#addPost").click(function () {

        let post = `
            <article class="post">
                <h2>New Blog Post</h2>
                <p>This is a newly added blog post.</p>
            </article>
        `;

        $("#blogList").append(post);
    });

    // Prepend featured post at the top
    $("#featured").click(function () {

        let post = `
            <article class="post highlight">
                <h2>Featured Blog Post</h2>
                <p>This is our featured article.</p>
            </article>
        `;

        $("#blogList").prepend(post);
    });

    // Remove last post
    $("#removePost").click(function () {
        $("#blogList").children(".post").last().remove();
    });

    // Add tag before and after the post
    $("#addTag").click(function () {

        let firstPost = $(".post").first();

        firstPost.before('<p class="tag">New Blog Section</p>');
        firstPost.after('<p class="tag">#Technology</p>');
    });

    // Highlight posts containing Java keyword
    $("#highlight").click(function () {

        $(".post").each(function () {

            if ($(this).text().toLowerCase().includes("java")) {
                $(this).addClass("highlight");
            }

        });
    });

});